import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-32 px-6 md:px-32 flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50 overflow-hidden"
    >
      <motion.div
        className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-16 max-w-4xl text-center flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold drop-shadow-lg bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
          Timeless Seven Wonders
        </h2>

        <p className="mt-6 text-orange-300 text-lg md:text-xl leading-relaxed italic">
          Discover the world's most extraordinary landmarks, from towering monuments to hidden marvels. Each wonder narrates a story of human ambition, creativity, and resilience, spanning centuries and inspiring generations. Immerse yourself in these remarkable sites and experience the grandeur of history, culture, and innovation that continues to shape our world today.
        </p>
      </motion.div>
    </section>
  );
}
