import React from "react";
import heroImg from "../assets/imgs/avengers-banner.webp";
import Btn from "./Btn.jsx";
export default function Hero() {
  return (
    <section className="relative">
      <img src={heroImg} alt="Superhelt" className="w-full h-auto" />
      <div className="absolute inset-0 bg-[#3836FD]/30" />
      <div className="absolute inset-0 flex flex-col items-start justify-center pl-24">
        <h1 className="text-white leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
          BOOK DIN <br /> SUPERHELT <br /> I DAG
        </h1>
        <div className="flex flex-wrap gap-8">
          <Btn>Book en mission</Btn>
          <Btn>Se vores helte</Btn>
        </div>
      </div>
    </section>
  );
}

// import Btn from './Btn';
// export default function Hero() {
//   return (
//     <section className="hero">
//  <img src={heroImg} alt="Superhelt" className="w-full h-auto"/>
//  <div className='flex flex-wrap gap-8'>
//   <Btn>Book en mission</Btn>
//   <Btn>Se vores helte</Btn>
//  </div>
