import React from 'react'
import { Link } from 'react-router'

export default function Btn({children, onClick, to,
   type = "button", disabled}) {
  const knapStil = "inline-block cursor-pointer rounded bg-[var(--btn-bg)] px-8 py-3 font-[family-name:var(--font-h3)] text-sm font-bold uppercase text-[var(--btn-text)] transition-colors hover:bg-[var(--btn-bg-hover)"
  
  if (to) {
    return <Link to={to} className={knapStil}>{children}</Link>
  }
  return (
    <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={knapStil}>
      {children}
    </button>
  )
}

