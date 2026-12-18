import React from 'react'

export default function Btn({children, onClick, type = "button", disabled}) {
  return (
    <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className="cursor-pointer rounded bg-[var(--btn-bg)] px-8 py-3 font-[family-name:var(--font-h3)] text-sm font-bold uppercase text-[var(--btn-text)] transition-colors hover:bg-[var(--btn-bg-hover)">
      {children}
    </button>
  )
}

