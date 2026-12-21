import { useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Hvem from "./components/Hvem.jsx";
import Overskrift from "./components/Overskrift.jsx";
import Popular from "./components/Popular.jsx";
import ProductModal from "./components/ProductModal.jsx";
import Footer from "./components/Footer.jsx";
import BookingForm from "./components/Bookingform.jsx"

import "./App.css";
import ProductCard from "./components/ProductCard.jsx";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Hvem />
      <Overskrift title={"Superhelte"} />
      <Popular />
      <ProductCard />
      < ProductModal />
      <BookingForm />
      <Footer />
    </>
  );
}

export default App;
