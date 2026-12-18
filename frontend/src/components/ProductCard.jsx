import React from 'react'
import { useState } from "react";
import ProductModal from "./ProductModal";

export default function ProductCard({ navn, billede, onClick}) {
  return (
    <button type="button" onClick={onClick} className='relativ block aspect-square w-full cursor-pointer overflow-hidden'>
      <img src={billede} alt={navn} className='h-full w-full object-cover' />
      <span className='absolute bottom-4 left-0 w-full text-center text-2xl font-black text-white'>
        {navn}
      </span>
      
    </button>
  )
}
