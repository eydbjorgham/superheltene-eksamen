import { pool } from "../db.js";
import * as bookingerRepository from "../repositories/bookinger.repositories.js";
import HTTPError from "../errorhandling/HTTPError.js";

/**********  REGLER *************/

// Regel: Start i fremtiden og højst 48 timers varighed
function tjekTid(start, slut) {
    if (isNaN(start) || isNaN(slut)) {
        throw new HTTPError("Ugyldig start- eller sluttid", 400);
    }
    if (start <= new Date()) {
        throw new HTTPError("Starttidspunktet skal være i fremtiden", 400);
    }
    if (slut <= start) {
        throw new HTTPError("Sluttidspunktet skal være efter starttidspunktet", 400);
    }

    const timer = (slut - start) / (1000 * 60 * 60);
    if (timer > 48) {
        throw new HTTPError("En mission må højst vare 48 timer", 400);
    }
    return timer;
}

// Regel: Nok helte til missionen
function tjekAntal(missionstype, antalHelte) {
    if (antalHelte < missionstype.min_antal_helte) {
        throw new HTTPError(`${missionstype.navn} kræver mindst ${missionstype.min_antal_helte} helte`, 400);
    }
}

// Regel: Helten må ikke være optaget og skal have 12 timers hvile
async function tjekLedighed(client, helte, start, slut) {
    for (const helt of helte) {
        const konflikt = await bookingerRepository.findOverlap(client, helt.id, start, slut);
        if (konflikt) {
            throw new HTTPError(`${helt.heltenavn} er optaget eller mangler hvile (${konflikt.bookingnummer})`, 409);
        }
    }
}

// Regel: Prisen beregnes her, ikke af kunden
function beregnPris(helte, timer, farlighed) {
    let sumTimepris = 0;
    for (const helt of helte) {
        sumTimepris += Number(helt.timepris);
    }
    const pris = sumTimepris * timer * (1 + farlighed /10);
    return Math.round(pris * 100) / 100;
}

/************** OPRET BOOKING ************/

export async function opretBooking(data) {
    // 1. Tjek tiden (kræver ikke databasen)
    const start = new Date(data.start_tid);
    const slut = new Date(data.slut_tid);
    const timer = tjekTid(start, slut);

    // 2. Lån en forbindelse, så alle queries kører i samme transaktion
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // 3. Findes missionstypen, og er der nok helte?
        const missionstype = await bookingerRepository.getMissionstype(client, data.missionstype_id);
        if (!missionstype) {
            throw new HTTPError("Missionstypen findes ikke", 404);
        }
        tjekAntal(missionstype, data.helte.length);

        // 4. Hent og lås heltene
        const helte = await bookingerRepository.laasHelte(client, data.helte);
        if (helte.length !== data.helte.length) {
            throw new HTTPError("En eller flere helte findes ikke", 404);
        }

        // 5. Er heltene ledige?
        await tjekLedighed(client, helte, start, slut);

        // 6. Opret bookingen med beregnet pris og bookingnummer
        const id = await bookingerRepository.naesteBookingId(client);
        const year = new Date().getFullYear();
        const bookingnummer = `HB-${year}-${String(id).padStart(4, "0")}`;

        const booking = await bookingerRepository.indsaetBooking(client, {
            id: id,
            bookingnummer: bookingnummer,
            kunde_id: data.kunde_id,
            missionstype_id: missionstype.id,
            by_id: data.by_id,
            start_tid: start,
            slut_tid: slut,
            pris: beregnPris(helte, timer, missionstype.farlighed),
            note: data.note ?? null,
        });

        // 7. Kobl heltene på bookingen
        for (const helt of helte) {
            await bookingerRepository.indsaetBookingHelt(client, booking.id, helt.id);
        }

        await client.query("COMMIT");
        return booking;
    } catch (error) {
        await client.query("ROLLBACK"); //fortryd alt hvis noget går galt
        throw error;                    //send fejlen videre til errorhandleren
    } finally {
        client.release();               //giv forbindelsen tilbage til poolen
    }
}

/************** AFBESTIL BOOKING ***************/

export async function afbestilBooking(id) {
    // 1. Findes bookingen?
    const booking = await bookingerRepository.getBookingById(id);
    if (!booking) {
        throw new HTTPError("booking ikke fundet", 404);
    }

    // 2. Regel: kun bekræftede bookinger kan afbestilles
    if (booking.status !== "bekraeftet") {
        throw new HTTPError(`Bookingen kan ikke afbestilles, da den er ${booking.status}`, 409);
    }

    // 3. Regel: mission må ikke være startet
    const nu = new Date();
    const start = new Date(booking.start_tid);
    if (start <= nu) {
        throw new HTTPError("Missionen er allerede startet og kan ikke afbestilles", 409);
    }

    // 4. Regel: gebyr på 50% hvis der er under 24 til start
    const timerTilStart = (start - nu) / (1000 * 60 * 60);
    const pris = Number(booking.pris);
    const gebyr = timerTilStart < 24 ? Math.round(pris * 0.5 * 100) / 100 : 0;

    // 5. Opdater booking
    const afbestilt = await bookingerRepository.afbestilBooking(id, gebyr);
    if (!afbestilt) {
        // en anden frontend nåede at afbestille den imens
        throw new HTTPError("Bookingen er allerede blevet afbestilt", 409);
    }

    return afbestilt;
}