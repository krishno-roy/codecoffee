import React from "react";
import MapImage from "../assets/world-map-CpXg2haz.png";
import { motion } from "framer-motion";

// Variants for input fields (slide in from left)
const inputVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: (i) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Contact = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-10">
      <div className="w-full max-w-6xl">
        {/* Heading */}
        <motion.h1
          className="text-2xl md:text-4xl font-bold text-center mb-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Buy our products from anywhere
        </motion.h1>

        {/* Content Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Form */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Enter Your Name",
                "Enter Your Email Address",
                "Enter Your Country Name",
                "Enter Your Zip Code",
              ].map((placeholder, i) => (
                <motion.input
                  key={i}
                  type="text"
                  placeholder={placeholder}
                  custom={i}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                  className="border border-gray-300 px-4 py-3 rounded w-full focus:ring-2 focus:ring-yellow-500 outline-none"
                />
              ))}
            </div>

            {/* Button */}
            <motion.button
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
              className="bg-yellow-500 py-3 px-4 mt-6 text-white font-bold rounded w-full hover:bg-yellow-600 transition"
            >
              Order Now
            </motion.button>
          </div>

          {/* Map Image (coming from right) */}
          <motion.div
            initial={{ x: 50, opacity: 0 }} // start from right
            animate={{ x: 0, opacity: 1 }} // slide into place
            transition={{ delay: 1.8, duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <img
              src={MapImage}
              alt="World Map"
              className="w-full max-w-md lg:max-w-full"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
