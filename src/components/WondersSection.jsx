import { motion } from "framer-motion";
import { MapPinIcon } from "@heroicons/react/24/solid"; 

const wonders = [
  {
    name: "Great Wall of China",
    year: "7th century BC",
    location: "China",
    description: `A monumental ribbon of stone, stretching across misty mountains and emerald valleys. It whispers tales of dynasties, resilience, and the human spirit.`,
    image: "/images/great-wall.jpg",
  },
  {
    name: "Petra",
    year: "5th century BC",
    location: "Jordan",
    description: `The rose-red city carved from cliffs, hidden within whispering canyons. Soft shadows dance over its facades, creating an ethereal glow that feels like stepping into a dream.`,
    image: "/images/petra.jpg",
  },
  {
    name: "Machu Picchu",
    year: "1450 CE",
    location: "Peru",
    description: `Nestled high in the Andes, Machu Picchu is a mystical maze of terraces and temples. Fog rolls across ancient stones, merging nature and civilization.`,
    image: "/images/machu-picchu.jpg",
  },
  {
    name: "Christ the Redeemer",
    year: "1922-1931",
    location: "Brazil",
    description: `Overlooking Rio, this colossal figure radiates peace and hope. Clouds drift around its crown in a serene, magical aura.`,
    image: "/images/christ.jpg",
  },
  {
    name: "Chichen Itza",
    year: "600 AD",
    location: "Mexico",
    description: `A pyramid rising from the jungle, telling stories of astronomy, ritual, and ancient wisdom.`,
    image: "/images/chichen-itza.jpg",
  },
  {
    name: "Colosseum",
    year: "80 AD",
    location: "Italy",
    description: `Rome’s iconic arena holds whispers of grandeur, drama, and human ambition.`,
    image: "/images/colosseum.jpg",
  },
  {
    name: "Taj Mahal",
    year: "1643-1653",
    location: "India",
    description: `A monument born of love, ivory domes shimmering at dawn. Gardens and pools create a symphony of artistry and devotion.`,
    image: "/images/taj-mahal.jpg",
  },
];

export default function WondersSection() {
  return (
    <section id="wonders" className="relative w-full bg-gradient-to-b from-rose-50 via-amber-50 to-emerald-50 font-['Quicksand'] py-28">
      {/* Timeline line */}
      <div className="hidden md:block absolute top-0 left-1/2 w-1 h-full border-l-2 border-amber-300/40 border-dashed transform -translate-x-1/2" />

      <div className="flex flex-col gap-36 relative">
        {wonders.map((wonder, index) => {
          const isEven = index % 2 === 1;
          const animationDirection = isEven ? 50 : -50;

          return (
            <motion.section
              key={wonder.name}
              className={`flex flex-col md:flex-row items-center gap-16 md:gap-24 px-6 md:px-32 ${
                isEven ? "md:flex-row-reverse" : ""
              } relative`}
              initial={{ opacity: 0, x: animationDirection }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              {/* Timeline Pin */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 transform -translate-y-1/2">
                <MapPinIcon className="w-8 h-8 text-amber-600 drop-shadow-md" />
              </div>

              {/* Image */}
              <motion.div
                className="relative md:w-1/2 rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-amber-300/40 bg-white/70 hover:scale-105 transition-transform duration-700 ease-out"
                whileHover={{ scale: 1.08 }}
              >
                <img
                  src={wonder.image}
                  alt={wonder.name}
                  className="w-full h-full object-cover rounded-[1.5rem]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 rounded-[1.5rem]" />
              </motion.div>

              {/* Text */}
              <motion.div
                className="md:w-1/2 text-center md:text-left space-y-5"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                {/* Title */}
                <h2 className="text-4xl md:text-5xl font-serif text-amber-700 drop-shadow-md">
                  {wonder.name}
                </h2>

                {/* Location + Year */}
                <p className="flex items-center justify-center md:justify-start gap-2 text-sm md:text-base text-amber-800 font-medium uppercase tracking-wide">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    className="w-4 h-4 text-amber-700"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a1 1 0 01-.832-.445c-1.943-2.77-5.168-7.503-5.168-10.305A6 6 0 1116 7.25c0 2.802-3.225 7.535-5.168 10.305A1 1 0 0110 18zm0-9a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{wonder.location}</span>
                  <span className="mx-0.5"></span>
                  <span className="text-amber-700">Built: {wonder.year}</span>
                </p>

                {/* Description */}
                <p className="text-lg md:text-xl text-gray-800 leading-relaxed italic px-1 md:px-0">
                  {wonder.description}
                </p>

                {/* Fun Fact */}
                <motion.p
                  className="mt-2 text-md md:text-lg text-amber-900 font-medium bg-amber-100/50 px-4 py-2 rounded-xl shadow-sm inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                >
                  Fun Fact: {getFunFact(wonder.name)}
                </motion.p>
              </motion.div>
            </motion.section>
          );
        })}
      </div>
    </section>
  );
}

function getFunFact(name) {
  const facts = {
    "Great Wall of China": "It’s more than 13,000 miles long and can even be seen from space!",
    Petra: "The city remained unknown to the Western world until 1812.",
    "Christ the Redeemer": "The statue weighs about 635 metric tons.",
    "Machu Picchu": "It was never discovered by Spanish conquistadors.",
    "Chichen Itza": "The pyramid is aligned with the sun during equinoxes.",
    Colosseum: "The Colosseum could hold up to 80,000 spectators.",
    "Taj Mahal": "The marble changes color depending on sunlight.",
  };
  return facts[name] || "";
}
