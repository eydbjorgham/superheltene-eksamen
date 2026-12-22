import React from 'react'
import Btn from './Btn';

export default function ProductModal({helt, by, onClose}) {
  if (!helt) return null;

  let svaghed = helt.svaghed;
  if (svaghed === null) {
  svaghed = "Ingen kendte";
  }

  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div className="relative w-full max-w-[1080px] max-h-[95vh] text-[#FDF6EC] bg-[#2D2A32] rounded-[40px]" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Luk" className="absolute top-4 right-4 text-3xl cursor-pointer">
          ✕
        </button>
        <div className="p-6 md:p-16">
          <div className="flex">
            <div className="w-1/2 flex flex-col justify-between">
              <div>
                <h1 className="text-[50px]">{helt.heltenavn}</h1>
                <p className="font-light text-[16px]">{helt.hemmelig_identitet}</p>
              </div>
              <p className="text-[20px] max-w-[80%] mb-4 leading-loose">{helt.beskrivelse}</p>
            </div>
            <div className="w-1/2">
              <img src={`http://localhost:3000/billeder/${helt.billede}`} alt={helt.heltenavn} className="w-full object-cover rounded-2xl aspect-square" />
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4 mt-12">
              <div>
                <p className="font-bold">Superhelteunivers:</p>
                <p>{helt.univers}</p>
              </div>
              <div>
                <p className="font-bold">Svagheder:</p>
                <p className="capitalize">{svaghed}</p>
              </div>
              <div className="flex gap-2 mt-auto mb-auto">
                <p className="font-bold">Lokation:</p>{" "}
                <p>
                  {by?.navn}, {by?.land}
                </p>
              </div>
              <div className="flex justify-between">
                <div className="flex gap-2 mt-auto mb-auto">
                  <p className="font-bold">Timepris:</p> <p>{helt.timepris},-</p>
                </div>
                <Btn>BOOK NU</Btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
