import { Routes, Route, Link} from "react-router-dom";



import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import PropsDemo from "./pages/PropsDemo";
import StateDemo from "./pages/StateDemo";
import EffectDemo from "./pages/EffectDemo";
import ThemePage from "./pages/ThemePage";
import Gallery from "./pages/Gallery";
import Team from "./pages/Team";
import RouterDemo from "./pages/RouterDemo";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} /> {" "}
        <Route path="/props" element={<PropsDemo />} />{" "}
        <Route path="/state" element={<StateDemo />} />
        <Route path="/effect" element={<EffectDemo />} />
        <Route path="/theme" element={<ThemePage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/team" element={<Team />} />
        <Route path="/router" element={<RouterDemo />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;