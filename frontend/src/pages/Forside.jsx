import Hero from "../components/Hero.jsx";
import Hvem from "../components/Hvem.jsx";
import Overskrift from "../components/Overskrift.jsx";
import Popular from "../components/Popular.jsx";


function Forside() {
  return (
    <>
      <Hero />
      <Hvem />
      <section className='mx-auto max-w-5xl px-6 xl:max-w-7xl 2xl:max-w-[1600px]'>
      < Overskrift title="Superhelte" className="pb-0"/>
      <Popular />
      </section>
    </>
  );
}

export default Forside;
