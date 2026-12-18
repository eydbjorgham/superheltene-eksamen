import React from "react";

export default function Overskrift({ title, children }) {
  return (
    <div className="flex items-center justify-between py-8">
      <h2 className="font-[family-name:var(--font-h2)] text-4xl font-black uppercase text-[var(--text-h2)] md:text-5xl ms-20">
        {title}
      </h2>
      {children}
    </div>
  );
}
