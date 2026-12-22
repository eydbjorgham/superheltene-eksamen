import { Routes, Route } from "react-router";
import Nav from "./components/Nav.jsx";
import Forside from "./pages/Forside.jsx";
import Helte from "./pages/Helte.jsx";
import Bekraeftelse from "./pages/Bekraeftelse.jsx";
import MinBooking from "./pages/MinBooking.jsx";
import Footer from "./components/Footer.jsx";
import BookEnMission from "./pages/BookEnMission.jsx"



function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Forside />} />
        <Route path="/helte" element={<Helte />} />
        <Route path="/bekraeftelse/:id" element={<Bekraeftelse />} />
        <Route path="/booking" element={<BookEnMission />} />
        <Route path="/minbooking" element={<MinBooking />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;