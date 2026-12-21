import { useState, useEffect } from "react";
import Overskrift from "../components/Overskrift";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function Helte() {
  const [helte, setHelte] = useState([]);
  const [valgtHelt, setValgtHelt] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/helte")
      .then((res) => res.json())
      .then((data) => setHelte(data))
      .catch((err) => console.error("Kunde ikke hente helte:", err.message));
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6">
      <Overskrift title="Vores helte" />
      <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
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
        <ProductModal helt={valgtHelt} onClose={() => setValgtHelt(null)}/>
      )}
      
    </main>
  );
}
