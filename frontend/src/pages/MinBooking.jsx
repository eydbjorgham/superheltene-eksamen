import { useState } from "react";
import Btn from "../components/Btn";
import Overskrift from "../components/Overskrift";
import superman from "../assets/imgs/supermanpic.webp";
import { useNavigate } from "react-router";

export default function MinBooking() {
const [accepted, setAccepted] = useState(false);
const navigate = useNavigate();

const helte = [
  { id: 1, navn: "Homelander", billede: superman },
  { id: 2, navn: "Superman", billede: superman },
  { id: 3, navn: "Starlight", billede: superman },
  { id: 4, navn: "A-Train", billede: superman },
];

  return (
    <section className="pb-12">
      <div className="w-[1080px] m-auto">
        <Overskrift title="MIN BOOKING" />
      </div>
      <div className="flex flex-col gap-8 w-[1080px] rounded-[40px] min-h-[920px] px-28 py-10 m-auto bg-[#3936FD]">
        <div className="flex gap-20 mt-12">
          <div className="flex-1 flex flex-col justify-between">
            <p className="bg-white font-bold text-[26px] content-center rounded-[10px] h-[40px] text-center">Info</p>

            <div className="flex gap-[10%]">
              <p className="flex-1 p-2 h-[60px] content-center rounded-[10px] bg-white">Dato</p>
              <p className="flex-1 p-2 h-[60px] content-center rounded-[10px] bg-white">Tid</p>
            </div>

            <div className="flex gap-[10%]">
              <p className="flex-1 p-2 h-[60px] content-center rounded-[10px] bg-white">By</p>
              <p className="flex-1 p-2 h-[60px] content-center rounded-[10px] bg-white">Adresse</p>
            </div>

            <p className="bg-white w-full rounded-[10px] h-[60px] p-2 content-center">Missionstype</p>
          </div>

          <div className={`flex-1 grid gap-2 aspect-square ${helte.length === 1 ? "grid-cols-1 grid-rows-1" : "grid-cols-2 grid-rows-2"}`}>
            {helte.map((helt) => (
              <div key={helt.id} className="relative overflow-hidden rounded-[10px]">
                <img src={helt.billede} alt={helt.navn} className="w-full h-full object-cover" />
                <p className="absolute bottom-2 inset-x-0 text-center text-white font-bold text-lg">{helt.navn}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-20 ">
          <p className="flex-1 bg-white rounded-[10px] p-2">Beskrivelse af missionen</p>

          <div className="flex-1 flex flex-col gap-4">
            <p className="flex-1 min-h-[100px] bg-white rounded-[10px] p-2">Evner</p>
            <p className="h-[50px] p-2 text-center content-center font-bold rounded-[10px] bg-white">Pris</p>
          </div>
        </div>

        <div className="flex gap-20 mb-12">
          <p className="flex-1 bg-white rounded-[10px] p-2">Disclaimer - afbestilling senest 24 timer før osv osv osv</p>

          <div className="flex-1 flex flex-col gap-4">
            <label className="flex items-center gap-4 text-white">
              <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
              Jeg accepterer handelsbetingelserne
            </label>
            <Btn disabled={!accepted} onClick={() => navigate("/bekraeftelse")}>
              BOOK NU
            </Btn>
            <p className="p-2 content-center rounded-[10px] bg-white">Med småt: os eller heltene står ikke for eventuelle skader eller dødsfald. Du betaler selv for skader</p>
          </div>
        </div>
      </div>
    </section>
  );
}
