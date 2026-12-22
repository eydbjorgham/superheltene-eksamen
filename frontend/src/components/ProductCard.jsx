import React from "react";

export default function ProductCard({ navn, billede, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative block aspect-square w-full cursor-pointer overflow-hidden transistion-transform duration-300 hover:z-10 hover:scale-105"
    >
      <img src={billede} alt={navn} loading="lazy" decoding="async" className="h-full w-full object-cover hover" />
      <span className="absolute bottom-4 left-0 w-full text-center text-2xl font-black text-white">
        {navn}
      </span>
    </button>
  );
}
