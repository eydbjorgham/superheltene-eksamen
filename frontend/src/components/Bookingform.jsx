import { useState, useEffect, useRef } from 'react';
import { useNavigate } from "react-router";
import { useForm, useWatch } from "react-hook-form";
import Btn from './Btn';


function FieldError({ error }) {
  if (!error) return null;
  return <p className="mb-2 text-sm text-red-200">{error.message}</p>;
}

function Chevron() {
  return (
    <svg
      className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="black"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Bookingform() {
  const [helte, setHelte] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/helte")
      .then((res) => res.json())
      .then((data) => setHelte(data))
      .catch((err) => console.error("Kunde ikke hente helte:", err.message));
  }, []);


  const form = useForm({
    defaultValues: {
      missionstype: "",
      helt: [],
    },
  });
  const { register, handleSubmit, formState, control } = form;
  const { errors, isSubmitting, isSubmitSuccessful } = formState;
  const valgteHelte = [].concat(useWatch({control, name: "helt"}) || []);


  const [heltAaben, setHeltAaben] = useState(false);
  const heltRef = useRef(null);

  useEffect(() => {
    const lukUdenfor = (e) => {
      if (heltRef.current && !heltRef.current.contains(e.target)) setHeltAaben(false);
    };
    document.addEventListener("mousedown", lukUdenfor);
    return () => document.removeEventListener("mousedown", lukUdenfor);
  }, []);

  const valgteNavne = helte
    .filter((h) => valgteHelte.includes(String(h.id)))
    .map((h) => h.heltenavn)
    .join(", ");

    const navigate = useNavigate();

    const onSubmit = async (data) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/minbooking", { state: data });
    };

  return (
    <section>
      <div className="w-[1080px] rounded-[40px] min-h-[720px] px-28 py-10 m-auto bg-[#3936FD]">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-2 items-end gap-x-6 gap-y-6">
            <div>
              <FieldError error={errors.navn} />
              <input
                type="text"
                placeholder="NAVN"
                className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                {...register("navn", {
                  required: "Navn skal udfyldes",
                  pattern: {
                    value: /^[A-Za-zæøåÆØÅ\s]+$/,
                    message: "Indtast et gyldigt navn",
                  },
                })}
              />
            </div>
            <div>
              <FieldError error={errors.missionstype} />
              <div className="relative">
                <select
                  className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black appearance-none"
                  {...register("missionstype", { required: "Vælg en missionstype" })}
                >
                  <option value="" disabled>MISSIONSTYPE</option>
                  <option value="redning">Redning</option>
                </select>
                <Chevron />
              </div>
            </div>

          
            <div>
              <FieldError error={errors.email} />
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                {...register("email", {
                  required: "Email skal udfyldes",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Email skal indeholde @ og domæne (.com, .dk osv.)",
                  },
                })}
              />
            </div>
            <div className="grid grid-cols-2 items-end gap-x-6">
              <div>
                <FieldError error={errors.adresse} />
                <input
                  type="text"
                  placeholder="ADRESSE"
                  className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                  {...register("adresse", { required: "Adresse skal udfyldes" })}
                />
              </div>
              <div>
                <FieldError error={errors.by} />
                <input
                  type="text"
                  placeholder="BY"
                  className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                  {...register("by", { required: "By skal udfyldes" })}
                />
              </div>
            </div>

            
            <div>
              <FieldError error={errors.telefon} />
              <input
                type="tel"
                placeholder="TELEFONNUMMER"
                className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                {...register("telefon", {
                  required: "Telefonnummer skal udfyldes",
                  pattern: {
                    value: /^\d{8}$/,
                    message: "Telefonnummer skal være 8 cifre",
                  },
                })}
              />
            </div>
            <div />

            
            <div>
              <FieldError error={errors.helt} />
              <div className="relative" ref={heltRef}>
              <button
                type="button"
                onClick={() => setHeltAaben((a) => !a)}
                className="w-full h-[60px] rounded-lg bg-white pl-6 pr-14 text-left font-bold text-black outline-none truncate"
              >
                {valgteNavne || "VÆLG EN ELLER FLERE HELTE (maks 4)"}
              </button>
              <Chevron />
              <div className={`absolute left-0 right-0 top-full z-10 mt-1 max-h-[200px] overflow-y-auto rounded-lg bg-white p-4 shadow-lg ${heltAaben ? "" : "hidden"}`}>
                {helte.map((helt) => {
                  const erValgt = valgteHelte.includes(String(helt.id));
                  const maxNaaet = valgteHelte.length >= 4 && !erValgt;
                  return (
                    <label
                      key={helt.id}
                      className={`flex items-center gap-3 py-1 font-bold text-black ${maxNaaet ? "opacity-40" : "cursor-pointer"}`}
                    >
                      <input
                        type="checkbox"
                        value={helt.id}
                        disabled={maxNaaet}
                        {...register("helt", {
                          validate: (v) => (v && v.length > 0) || "Vælg mindst én helt",
                        })}
                      />
                      {helt.heltenavn}
                    </label>
                  );
                })}
              </div>
              </div>
            </div>
            <div className="grid grid-cols-2 items-end gap-x-6">
              <div>
                <FieldError error={errors.dato} />
                <input
                  type="text"
                  placeholder="DD-MM-YYYY"
                  className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                  {...register("dato", {
                    required: "Dato skal udfyldes",
                    pattern: {
                      value: /^\d{2}-\d{2}-\d{4}$/,
                      message: "Brug formatet DD-MM-YYYY",
                    },
                  })}
                />
              </div>
              <div>
                <FieldError error={errors.tid} />
                <input
                  type="text"
                  placeholder="KL 00:00"
                  className="w-full h-[60px] rounded-lg bg-white px-6 font-bold uppercase text-black outline-none placeholder:text-black"
                  {...register("tid", { required: "Tidspunkt skal udfyldes" })}
                />
              </div>
            </div>

            
            <div className="col-span-2">
              <FieldError error={errors.beskrivelse} />
              <textarea
                placeholder="BESKRIV MISSIONEN HER"
                className="w-full h-[190px] resize-none rounded-lg bg-white px-6 py-5 font-bold uppercase text-black outline-none placeholder:text-black"
                {...register("beskrivelse", { required: "Beskrivelse skal udfyldes" })}
              />
            </div>
          </div>

          
          <div className="mt-6 flex items-end justify-between">
            <div className="flex flex-col gap-4 text-sm text-white">
              <div>
                <FieldError error={errors.accept} />
                <label className="flex items-center gap-4">
                  <div className="relative h-[26px] w-[26px] shrink-0">
                    <input
                      type="checkbox"
                      className="peer h-full w-full cursor-pointer appearance-none rounded bg-white"
                      {...register("accept", { required: "Du skal acceptere for at booke" })}
                    />
                    <svg
                      className="pointer-events-none absolute inset-0 m-auto hidden h-4 w-4 peer-checked:block"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="black"
                      strokeWidth="4"
                      strokeLinecap="round"
                    >
                      <path d="M5 5L19 19M19 5L5 19" />
                    </svg>
                  </div>
                  <span>
                    Jeg accepterer, at mine data bruges til at underminere mit privatliv på internettet{" "}
                    <span className="text-yellow-400">*</span>
                  </span>
                </label>
              </div>
              <div>
                <FieldError error={errors.superskurke} />
                <label className="flex items-center gap-4">
                  <div className="relative h-[26px] w-[26px] shrink-0">
                    <input
                      type="checkbox"
                      className="peer h-full w-full cursor-pointer appearance-none rounded bg-white"
                      {...register("superskurke", { required: "Du skal være enig for at booke" })}
                    />
                    <svg
                      className="pointer-events-none absolute inset-0 m-auto hidden h-4 w-4 peer-checked:block"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="black"
                      strokeWidth="4"
                      strokeLinecap="round"
                    >
                      <path d="M5 5L19 19M19 5L5 19" />
                    </svg>
                  </div>
                  <span>
                    Superhelte er de bedste i verden{" "}
                    <span className="text-yellow-400">*</span>
                  </span>
                </label>
              </div>
            </div>

            <div className="flex-col">
              <Btn type="submit" disabled={isSubmitting}>
                {isSubmitting ? "BOOKER..." : "BOOK"}
              </Btn>
              {isSubmitSuccessful && (
                <p className="mt-4 text-center font-semibold text-green-300">Booking sendt!</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
