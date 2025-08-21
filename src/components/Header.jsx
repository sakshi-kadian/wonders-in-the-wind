import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ["Go Back", "About", "Wonders"];
  const navigate = useNavigate();

  const handleNavClick = (link) => {
    if (link === "Go Back") {
      navigate("/"); 
    } else {
      const section = document.getElementById(link.toLowerCase());
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="w-full z-50 bg-gradient-to-r from-sky-200/40 via-sky-100/20 to-sky-300/40 backdrop-blur-3xl shadow-xl border-b border-sky-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4 md:px-8">
        <div
          className="text-3xl font-extrabold font-sans text-blue-700 tracking-wide cursor-pointer drop-shadow-md 
             hover:text-blue-900 hover:scale-110 hover:drop-shadow-lg transition-all duration-300"
          onClick={() => navigate("/")}
        >
          Wonders in the Wind
        </div>

        <nav className="hidden md:flex gap-8 font-semibold text-blue-600 uppercase tracking-wide text-lg">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleNavClick(link)}
              className="relative overflow-hidden hover:text-blue-800 cursor-pointer transform hover:scale-105 transition-all"
            >
              {link}
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 opacity-0 group-hover:opacity-100 transition-all"></span>
            </button>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl text-blue-600 focus:outline-none hover:text-blue-800 transition-colors"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/20 backdrop-blur-3xl flex flex-col items-center py-8 gap-6 shadow-2xl border-t border-blue-300
                        hover:shadow-3xl transition-shadow duration-300">
          {navLinks.map((link) => (
            <button
              key={link}
              className="text-xl font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer transform hover:scale-105"
              onClick={() => handleNavClick(link)}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
