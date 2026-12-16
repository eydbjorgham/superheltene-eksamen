import React from "react";

export default function Nav() {
  return (
    <>
      <nav className="flex flex-row items-center justify-between py-5 px-20">
        <a href="/">
          <h3 className="font-[family-name:var(--font-h1)] text-3xl">Superheltene</h3>
        </a>
        <div className="flex flex-row gap-4">
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded-lg hover:opacity-90">
            <a href="/">Helte</a>
          </button>
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded-lg hover:opacity-90">
            <a href="/">Book en mission</a>
          </button>
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded-lg hover:opacity-90">
            <a href="/">Min booking</a>
          </button>
        </div>
      </nav>
    </>
  );
}
