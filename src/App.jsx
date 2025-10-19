import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Temperature from "./pages/Temperature";
import CO2 from "./pages/CO2";
import Methane from "./pages/Methane";
import NO2 from "./pages/NO2";
import ArcticIce from "./pages/ArcticIce";
import NavBar from "./componets/NavBar";

function App() {
  return (
    <Router>
      <div className="">
        <NavBar />
        <div className="flex justify-center p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/temperature" element={<Temperature />} />
            <Route path="/co2" element={<CO2 />} />
            <Route path="/methane" element={<Methane />} />
            <Route path="/no2" element={<NO2 />} />
            <Route path="/arctic-ice" element={<ArcticIce />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
export default App;
