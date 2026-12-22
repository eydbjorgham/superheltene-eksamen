import { useState, useEffect } from "react";
import { useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import Btn from "../components/Btn";
import Overskrift from "../components/Overskrift";

function formatDato(dato) {
  return new Date(dato).toLocaleString("da-DK", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPris(pris) {
    return Number(pris).toLocaleString("da-DK", {
        style: "currency",
        currency: "DKK",
    });
}

const statusTekst = {
  bekraeftet: "Bekræftet – dine helte er klar",
  afsluttet: "Afsluttet – missionen er fuldført",
  afbestilt: "Afbestilt",
};

export default function Bekraeftelse() {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/bookinger/${id}`)
        .then((res) => res.json())
        .then((data) => setBooking(data))
        .catch((err) => console.error("Kunne ikke hente bookuing:", err.message));
    }, [id]);

    if (!booking) return <p>Henter booking...</p>;

  return (
    <>
      <div className="max-w-[1080px] m-auto">
        <Overskrift title="Bekræftelse" />

        <div className="bg-[var(--bg-blue)] py-[20px] mb-[50px] min-h-[1070px] rounded-[20px]">
          <h3 className="flex justify-center items-center text-white py-3 font-bold">Tak for din booking, {booking.kundenavn}!</h3>
          <p className="flex justify-center text-white">Bookingnummer: {booking.bookingnummer}</p>
          <div className="flex gap-[70px] font-[family-name:var(--font-p)] max-w-[856px] m-auto items-start mt-8">
            {/* Venstre kolonne */}
            <div className="flex flex-col gap-6 w-[80%]">
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Missionstype:</p>
                <p>{booking.mission}</p>
                <p className="font-bold">By:</p>
                <p>{booking.by}</p>
                <p className="font-bold">Start:</p>
                <p>{formatDato(booking.start_tid)}</p>
                <p className="font-bold">Slut:</p>
                <p>{formatDato(booking.slut_tid)}</p>
                <p className="font-bold">Pris:</p>
                <p>{formatPris(booking.pris)}</p>
              </div>
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7 mt-5">
                <p className="font-bold">Du har bestilt {booking.helte.length === 1 ? "1 helt" : `${booking.helte.length} helte`}</p>
                <p>{booking.helte.map((helt) => helt.heltenavn).join(", ")}</p>
              </div>
              <div className={`grid gap-4 ${booking.helte.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                {booking.helte.map((helt) => (
                  <div key={helt.id} className="overflow-hidden rounded-[10px]">
                    <ProductCard navn={helt.heltenavn} billede={`http://localhost:3000/billeder/${helt.billede}`} />
                  </div>
                ))}
              </div>
              {/* <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Evner:</p>
                <p>{booking.evner}</p>
              </div> */}
            </div>

            {/* Højre kolonne */}
            <div className="flex flex-col gap-5 w-[80%]">
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Status:</p>
                <p>{statusTekst[booking.status] ?? booking.status}</p>
              </div>

              {booking.note && (
                <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                  <p className="font-bold">Din note til heltene:</p>
                  <p>{booking.note}</p>
                </div>
              )}

              <div className="flex flex-col gap-4 mt-10">
                <Btn>Se din ordre</Btn>
                <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                  <p className="text-sm">Med småt: os eller heltene står ikke for eventuelle skader eller dødsfald. Du betaler selv for skader</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
