// import React from 'react'
import Btn from "../components/Btn";
import Overskrift from "../components/Overskrift";

export default function Bekraeftelse() {
  return (
    <>
      <div className="max-w-[1080px] m-auto">
        <Overskrift title="Bekræftelse" />

        <div className="bg-[var(--bg-blue)] py-[20px] mb-[50px] min-h-[1070px] rounded-[20px]">
          <h3 className="flex justify-center items-center text-white py-3 font-bold">Tak for din booking!</h3>
          <div className="flex gap-[70px] font-[family-name:var(--font-p)] max-w-[856px] m-auto items-start mt-8">
            
            {/* Venstre kolonne */}
            <div className="flex flex-col gap-6 w-[80%]">
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p>Missionstype: Kat i træ</p>
                <p>By: Missisippi</p>
                <p>Start- og sluttidspunkt: 2. November til 3. November</p>
              </div>
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Du har bestilt:</p>
                <p>Placeholdertext</p>
              </div>
              <div>
                <div className="overflow-hidden relative ">
                  <img src="/src/assets/imgs/supermanpic.webp" alt="Bestilt superhelt" className="h-auto rounded-[10px]" />
                  <p className="absolute bottom-2 inset-x-0 text-center text-white text-xl mb-3">Superheltenavn</p>
                </div>
              </div>
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Evner:</p>
                <p>Evner</p>
              </div>
            </div>

            {/* Højre kolonne */}
            <div className="flex flex-col gap-5 w-[80%]">
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p>Status: Påbegyndt/Afsluttet</p>
              </div>
              <div className="bg-[var(--bg-white)] px-4 rounded-[10px] py-5 leading-7">
                <p className="font-bold">Kundens note:</p>
                <p>Note</p>
              </div>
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
