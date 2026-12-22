import React from "react";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import Btn from "./Btn";
import Overskrift from "./Overskrift";

export default function Popular() {
  const [helte, setHelte] = useState([]);
  const [valgtHelt, setValgtHelt] = useState(null);

    const [valgtHelt, setValgtHelt] = useState(null);
    const [byer, setByer] = useState([]);

    const valgtBy = byer.find((by) => by.id === valgtHelt?.by_id);

    useEffect(() => {
      fetch("http://localhost:3000/byer")
        .then((res) => res.json())
        .then((data) => setByer(data))
        .catch((err) => console.error("Kunde ikke hente by:", err.message));
    }, []);

  useEffect(() => {
    fetch("http://localhost:3000/helte/populaere")
      .then((res) => res.json())
      .then((data) => setHelte(data))
      .catch((err) =>
        console.error("Kunne ikke hente populære helte:", err.message)
      );
  }, []);

  return (
    <section className="mx-auto max-w-6xl">
      <Overskrift title={"Superhelte"} className="!pb-0" />
      <div className="mb-8 flex items-center justify-between">
        <h5 className="text-[var(--text-h5)] font-[family-name:var(--font-h5)] font-[var(--font-weight-h5)] text-[length:var(--font-size-h5)]">
          Mest populære
        </h5>
        <Btn to="/helte">Se alle helte</Btn>
      </div>
      <div className="grid grid-cols-2 gap-8 lg:grid-cols-3 mx-auto max-w-6xl mb-8">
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
        <ProductModal helt={valgtHelt} onClose={() => setValgtHelt(null)} />
      )}
    </section>
  );
}
