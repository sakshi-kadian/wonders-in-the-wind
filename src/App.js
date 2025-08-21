import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingHero from "./pages/LandingHero";
import MainSite from "./pages/MainSite";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingHero />} />
        <Route path="/wonders" element={<MainSite />} />
      </Routes>
    </Router>
  );
}

export default App;
