import React from 'react'

export default function Nav() {
  return (
    <nav className="flex flex-row items-center justify-between">
      <h3 className="text-xl font-bold">Superheltene</h3>
      <div className="flex flex-row gap-4">
        <button>
          <a href="/">Helte</a>
        </button>
        <button>
          <a href="/">Book en mission</a>
        </button>
        <button>
          <a href="/">Min booking</a>
        </button>
      </div>
    </nav>
  );
}


