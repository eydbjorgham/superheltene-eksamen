import Hero from "../components/Hero.jsx";
import Hvem from "../components/Hvem.jsx";
import Overskrift from "../components/Overskrift.jsx";
import Popular from "../components/Popular.jsx";
import ProductModal from "../components/ProductModal.jsx";


function Forside() {
  return (
    <>

      <Hero />
      <Hvem />
      < Overskrift title="Superhelte" className="ms-20"/>
      <Popular />
      

    </>
  );
}

export default Forside;
