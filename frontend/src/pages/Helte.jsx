import {useState, useEffect} from "react";
import Overskrift from "../components/Overskrift";
import ProductCard from "../components/ProductCard";

export default function Helte() {
    const [helte, setHelte] = useState([])
    const [valgtHelt, setValgtHelt] = useState(null)


useEffect(() => {
    fetch("http://localhost:3000/helte")
    .then((res) => res.json())
    .then((data) => setHelte(data))
    .catch((err) => console.error("Kunde ikke hente helte:", err.message))
}, [])
}