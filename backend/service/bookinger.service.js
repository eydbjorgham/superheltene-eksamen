import { pool } from "../db.js";
import * as bookingerRepository from "../repositories/bookinger.repositories.js";
import HTTPError from "../errorhandling/HTTPError.js";

// ========== REGLER ============

// Regel: Start i fremtiden og højst 48 timers varighed
function tjekTid(start, slut) {
    if (isNaN(start) || isNaN(slut)) {
        throw new HTTPError(400, "Ugyldig start- eller sluttid");
    }
    if (start <= new Date()) {
        throw new HTTPError(400, "Starttidspunktet skal være i fremtiden");
    }
    if (slut <= start) {
        throw new HTTPError(400, "Sluttidspunktet skal være efter starttidspunktet");
    }

    const timer = (slut - start) / (1000 * 60 * 60);
    if (timer > 48) {
        throw new HTTPError(400, "En mission må højst vare 48 timer");
    }
    return timer;
}

// Regel: Nok helte til missionen
function tjekAntal(missionstype, antalHelte) {
    if (antalHelte < missionstype.min_antal_helte) {
        throw new HTTPError(400, `${missionstype.navn} kræver mindst ${missionstype.min_antal_helte} helte`);
    }
}

// Regel: Helten må ikke være optaget og skal have 12 timers hvile
async function tjekLedighed(client, helte, start, slut) {
    for (const helt of helte) {
        const konflikt = await bookingerRepository.findOverlap(client, helt.id, start, slut);
        if (konflikt) {
            throw new HTTPError(409, `${helt.heltenavn} er optaget eller mangler hvile (${konflikt.bookingnummer})`);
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

// ========= OPRET BOOKING ===========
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
            throw new HTTPError(404, "Missionstypen findes ikke");
        }
        tjekAntal(missionstype, data.helte.length);

        // 4. Hent og lås heltene
        const helte = await bookingerRepository.laasHelte(client, data.helte);
        if (helte.length !== data.helte.length) {
            throw new HTTPError(404, "En eller flere helte findes ikke");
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