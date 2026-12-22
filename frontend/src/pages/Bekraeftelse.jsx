// import React from 'react'
import Btn from "../components/Btn";
import Overskrift from "../components/Overskrift";

export default function Bekraeftelse() {
  return (
    <>
      <Overskrift title="Bekræftelse" />
      <div className="bg-[var(--bg-blue)] py-[20px] mb-[50px] max-w-[1256px] min-h-[1070px] rounded-[20px] m-auto">
        <h3 className="flex justify-center items-center text-white py-3">Tak for din booking!</h3>

        {/* Venstre kolonne */}
        <div className="grid grid-cols-[fit-content(500px)_1fr] gap-5 font-[family-name:var(--font-p)] max-w-[1021px] m-auto items-start mt-8">
          <div className="flex flex-col gap-5">
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] w-[80%] py-3">
              <p>Missionstype: Kat i træ</p>
              <p>By: Missisippi</p>
              <p>Start- og sluttidspunkt: 2. November til 3. November</p>
            </div>
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] w-[80%] py-3">
              <p className="font-bold">Du har bestilt:</p>
              <p>Placeholdertext</p>
            </div>
            <div>
              <p className="text-white text-xl mb-3">Superheltenavn</p>
              <img src="/src/assets/imgs/supermanpic.webp" alt="Bestilt superhelt" className="w-[80%] h-auto rounded-[10px]" />
            </div>
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] w-[80%] py-3">
              <p className="font-bold">Evner:</p>
              <p>Evner</p>
            </div>
          </div>

          {/* Højre kolonne */}
          <div className="flex flex-col gap-5">
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] w-[80%] py-3">
              <p>Status: </p>
            </div>
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] w-[80%] py-3">
              <p className="font-bold">Kundens note:</p>
              <p>Note</p>
            </div>
            <div className="flex flex-col gap-4 w-[80%] mt-10">
            <Btn>Se din ordre</Btn>
            <div className="bg-[var(--bg-white)] px-3 rounded-[10px] py-3">
              <p>Med småt: os eller heltene står ikke for eventuelle skader eller dødsfald. Du betaler selv for skader</p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
