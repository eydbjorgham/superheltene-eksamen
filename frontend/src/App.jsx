import { useState } from "react";
import Hero from "./components/Hero.jsx";
import Nav from "./components/Nav.jsx";
import Hvem from "./components/Hvem.jsx";
import ProductModal from "./components/ProductModal.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Hvem />
      <ProductModal />
    </>
  );
}

export default App;
