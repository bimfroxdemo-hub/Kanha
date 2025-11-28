/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

const ACCENT = "#6082B6";

const TopDairyBrand = () => {
  const logos = [
    "/aa1.png",
    "/mm1.png",
    "/hh1.png",
    "/pp1.png",
    "/ss1.jpeg",
    "/nn1.jpeg",
  ];

  // Duplicate logos to create smooth infinite scroll
  const logosLoop = [...logos, ...logos, ...logos];

  const scrollAnimation = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section className="bg-[#FFF8E7] py-5 px-6">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h1
          className="text-3xl font-bold tracking-wide"
          style={{ color: ACCENT }}
        >
          Top Dairy Brands
        </h1>

        <p
          className="mt-2 italic"
          style={{ color: ACCENT }}
        >
          Trusted names in quality dairy products
        </p>
      </div>

      {/* Marquee Logos */}
      <div className="overflow-hidden w-full py-6">
        <motion.div
          className="flex space-x-6 sm:space-x-10 md:space-x-16 lg:space-x-20"
          variants={scrollAnimation}
          animate="animate"
          style={{ width: "max-content" }}
        >
          {logosLoop.map((logo, index) => (
            <motion.figure
              key={index}
              className="
                flex-shrink-0 
                w-24 sm:w-28 md:w-32 lg:w-40 
                h-16 sm:h-20 md:h-24 lg:h-28 
                flex items-center justify-center 
                bg-white shadow-md rounded-2xl 
                p-2 sm:p-3 
                hover:scale-110 hover:shadow-xl 
                transition-transform duration-400 
                cursor-pointer
              "
              whileHover={{ rotate: 2 }}
            >
              <img
                src={logo}
                alt={`Dairy brand ${index + 1}`}
                className="max-h-10 sm:max-h-14 md:max-h-16 lg:max-h-20 object-contain"
              />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TopDairyBrand;
