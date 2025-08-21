import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full h-screen overflow-hidden" id="hero">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>

      <motion.div
        className="absolute inset-0 flex flex-col items-end justify-center text-right px-10 md:px-20 z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: -30 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h1 className="text-6xl md:text-8xl font-extrabold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-orange-300 to-sky-300 bg-[length:200%_auto] animate-[shimmer_4s_linear_infinite] drop-shadow-lg">
          Wonders in the Wind
        </h1>

        <motion.button
          onClick={() => navigate("/wonders")}
          className="relative text-xl font-bold text-white px-6 py-3 rounded-lg backdrop-blur-md border border-white/30 overflow-hidden transition-all group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Begin the Journey
          <span className="absolute inset-0 bg-gradient-to-r from-amber-300 via-orange-400 to-sky-300 opacity-0 group-hover:opacity-20 rounded-xl transition-all duration-500"></span>
          <span className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-amber-200 to-sky-300 transition-all duration-500 group-hover:w-full"></span>
          <span className="absolute top-0 right-0 w-[2px] h-0 bg-gradient-to-b from-amber-200 to-sky-300 transition-all duration-500 group-hover:h-full"></span>
          <span className="absolute bottom-0 right-0 w-0 h-[2px] bg-gradient-to-l from-amber-200 to-sky-300 transition-all duration-500 group-hover:w-full"></span>
          <span className="absolute bottom-0 left-0 w-[2px] h-0 bg-gradient-to-t from-amber-200 to-sky-300 transition-all duration-500 group-hover:h-full"></span>
        </motion.button>
      </motion.div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
}

export default Hero;
