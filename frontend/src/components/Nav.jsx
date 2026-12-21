import React from 'react';
import { Link, NavLink } from 'react-router'; 
import logo from '../assets/imgs/superhero_logo1024x1024.svg';

const btnStyle = "bg-[var(--nav-btn-bg)] text-white px-4 py-2 rounded hover:opacity-90";
export default function Nav() {
  return (
    <>
      <nav className="flex flex-row items-center justify-between py-5 max-w-[1300px] m-auto">
        <Link to="/">
          <img src={logo} alt="logo" className="w-[120px] h-auto" />
        </Link>
        <div className="flex flex-row gap-4">
          <NavLink to="/helte" className={btnStyle}>Helte</NavLink>
          <NavLink to="/booking" className={btnStyle}>Book en mission</NavLink>
          <NavLink to="/min-booking" className={btnStyle}>Min booking</NavLink>
        </div>
      </nav>
    </>
  );
}


