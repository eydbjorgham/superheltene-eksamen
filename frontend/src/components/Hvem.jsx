import React from 'react'
import hvemImg from "../assets/imgs/supermanpic.webp";

export default function Hvem() {
  return (
    <div className="bg-[#3836FD]">
      <div className="flex justify-evenly pt-[90px] pb-[90px]">
        <div className="flex-col max-w-[40%]">
          <h3 className="text-white">Hvem er vi?</h3>
          <p className="text-white max-w-[80%] leading-loose mt-14">Vi er Superheltene. Et superheltebureau, som tilbyder booking af superhelte til enhver situation. Om du skal holde børnefødselsdag, firmafest eller hjælpe en kat ned fra et træ, har vi den helt rigtige helt til dit behov. Hvis dig eller din virksomhed har behov for hjælp til sikkerhed, eller hvis universet selv er i fare, kan du booke et helt hold af dine favoritsuperhelte. Intet er for småt eller for stort til at vi hjælper til. Ved særlige henvendelser bedes du kontakte os, og så snakker vi om mulighederne. </p>
        </div>
        <img src={hvemImg} alt="superman" className="w-[35%] h-auto" />
      </div>
    </div>
  );
}
