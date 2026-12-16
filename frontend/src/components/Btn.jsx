import React from 'react'

export default function Btn({children, onClick}) {
  return (
    <button
    type="button"
    onClick={onClick}
    className="rounded bg-[#F2A541] px-8 py-3 text-sm font-bold uppercase text-black cursor-pointer transition-colors hover:bg-[#d98f2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
      {children}
    </button>
  )
}

