import React from 'react'
import productImg from "../assets/imgs/supermanpic.webp";
import Btn from './Btn';
// {
//   (isOpen, onClose);
// } SKAL LIGGE I PARENTESER I ProductModal
export default function ProductModal() {
  // if (!isOpen) return null;

  return (
    <section>
      {/* className "fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose} SKAL LIGGE I SECTION */}
      {/* <div
        className="relative w-[1080px] h-[720px] p-16 text-[#FDF6EC] bg-[#2D2A32]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Luk"
          className="absolute top-4 right-4 text-3xl cursor-pointer"
        >
          ✕
        </button> */}
      <div className="w-[1080px] h-[720px] p-16 m-auto text-[#FDF6EC] rounded-[40px] border bg-[#2D2A32]">
        <div className="flex">
          <div className="w-1/2 flex flex-col justify-between">
            <div>
              <h1 className="text-[56px]">Homelander</h1>
              <p className="font-light text-[16px]">Dæknavn: John</p>
            </div>
            <p className="text-[20px] max-w-[80%] mb-4 leading-loose">Homelander er en af verdens mest magtfulde helte med flugt, laserøjne og uovervindelig styrke. Han er ekstremt farlig og uforudsigelig, så han kræver stor forsigtighed.</p>
          </div>
          <div className="w-1/2">
            <img src={productImg} alt="superman" className="object-cover rounded-2xl aspect-square" />
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-4 mt-12">
            <div>
              <p className="font-bold">Superhelteunivers:</p>
              <p>The Boys</p>
            </div>
            <div>
              <p className="font-bold">Svagheder:</p>
              <p>Ingen Kendte</p>
            </div>
            <div className="flex gap-2 mt-auto mb-auto">
              <p className="font-bold">Lokation:</p> <p>New York</p>
            </div>
            <div className="flex justify-between">
              <div className="flex gap-2 mt-auto mb-auto">
                <p className="font-bold">Timepris:</p> <p>50.000 DKK</p>
              </div>
              <Btn>BOOK NU</Btn>
            </div>
          </div>
        </div>
      </div>
      {/* </div> */}
    </section>
  );
}
