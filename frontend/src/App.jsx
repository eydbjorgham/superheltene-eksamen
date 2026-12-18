import { useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Hvem from "./components/Hvem.jsx";
import ProductModal from "./components/ProductModal.jsx";
import Popular from "./components/Popular.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Hvem />
      <Popular />
      <ProductModal />
    </>
  );
}

export default App;
