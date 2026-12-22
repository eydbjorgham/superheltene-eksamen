import { useState, useEffect } from "react";
import Overskrift from "../components/Overskrift";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function Helte() {
  const [helte, setHelte] = useState([]);
  const [valgtHelt, setValgtHelt] = useState(null);
  const [byer, setByer] = useState([]);

  const valgtBy = byer.find((by) => by.id === valgtHelt?.by_id);


  useEffect(() => {
    fetch("http://localhost:3000/helte")
      .then((res) => res.json())
      .then((data) => setHelte(data))
      .catch((err) => console.error("Kunde ikke hente helte:", err.message));
  }, []);
  useEffect(() => {
    fetch("http://localhost:3000/byer")
      .then((res) => res.json())
      .then((data) => setByer(data))
      .catch((err) => console.error("Kunde ikke hente by:", err.message));
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6 xl:max-w-7xl 2xl:max-w-[1600px]">
      <Overskrift title="Vores helte" />
      <div className="grid grid-cols-2 gap-8 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 mb-8">
        {helte.map((helt) => (
          <ProductCard
            key={helt.id}
            navn={helt.heltenavn}
            billede={`http://localhost:3000/billeder/${helt.billede}`}
            onClick={() => setValgtHelt(helt)}
          />
        ))}
      </div>

      {valgtHelt && (
        <ProductModal helt={valgtHelt} by={valgtBy} onClose={() => setValgtHelt(null)}/>
      )}
      
    </main>
  );
}
