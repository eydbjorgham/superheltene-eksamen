import React from "react";
import facebookIcon from "../assets/imgs/facebook.svg";
import instagramIcon from "../assets/imgs/instagram.svg";
import linkedinIcon from "../assets/imgs/linkedin.svg";

export default function Footer() {
  return (
    <footer className="bg-[var(--footer-bg)] text-white py-[60px]">
      <div className="flex align-center justify-between max-w-[1289px] m-auto leading-8">
        <ul className="flex flex-col list-disc list-inside">
          <p className="pb-2 text-[20px] font-bold">Hjælp og kontakt</p>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              FAQ
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Kontaktoplysninger
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Vilkår og betingelser
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Kundeservice
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Cookieindstillinger
            </a>
          </li>
        </ul>
        <ul className="flex flex-col list-disc list-inside">
          <p className="pb-2 text-[20px] font-bold">Om Superhelteshoppen</p>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Karriere
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Superheltelogin
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Presse
            </a>
          </li>
        </ul>
        <ul className="flex flex-col list-disc list-inside">
          <p className="pb-2 text-[20px] font-bold">Dine fordele</p>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Fortrydelsesret
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Gavekort
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Tilmeld dig vores nyhedsbrev
            </a>
          </li>
          <li>
            <a href="/" className="underline decoration-transparent transition-all duration-200 hover:decoration-current">
              Meet & Greet
            </a>
          </li>
        </ul>
      </div>
      <div className="flex gap-4 justify-center pt-5">
        <a href="/">
          <img src={instagramIcon} alt="Instagram" className="w-8 h-8" />
        </a>
        <a href="/">
          <img src={linkedinIcon} alt="LinkedIn" className="w-8 h-8" />
        </a>
        <a href="/">
          <img src={facebookIcon} alt="Facebook" className="w-8 h-8" />
        </a>
      </div>
    </footer>
  );
}
