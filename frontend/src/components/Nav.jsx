import React from 'react'


export default function Nav() {
  return (
    <>
      <nav className="flex flex-row items-center justify-between py-5 px-10">
        <img src="./src/assets/imgs/superhero_logo1024x1024.svg" alt="logo" className='h-12 width-auto'/>
        {/* <h3 className="text-xl font-[var(--font-h1)]">Superheltene</h3> */}
        <div className="flex flex-row gap-4">
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded hover:opacity-90">
            <a href="/">Helte</a>
          </button>
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded hover:opacity-90">
            <a href="/">Book en mission</a>
          </button>
          <button className="bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded hover:opacity-90">
            <a href="/">Min booking</a>
          </button>
        </div>
      </nav>
    </>
  );
}


