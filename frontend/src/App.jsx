import { useState } from "react";
import Hero from "./components/Hero.jsx";
import Nav from "./components/Nav.jsx";
import Hvem from "./components/Hvem.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Hvem />
    </>
  );
}

export default App;
