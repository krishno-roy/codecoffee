import React from "react";
import { motion } from "framer-motion";
import BannerImage from "../assets/coffee-cover-IQUjwOYO.jpg";
import PlayStorButton from "../assets/play_store-DbkwCeg2.png";
import AppStorButton from "../assets/app_store-BqgDInZP.png";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const buttonsContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const Promotion = () => {
  return (
    <div
      className="relative container mx-auto min-h-[400px] md:min-h-[300px] lg:min-h-[350px] rounded-2xl flex items-center justify-end px-6 lg:px-16 overflow-hidden"
      style={{
        backgroundImage: `url(${BannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Content Section */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="text-center max-w-lg p-6 rounded-xl"
      >
        <motion.h2
          variants={fadeUp}
          className="text-2xl md:text-4xl font-bold text-black mb-4"
        >
          Download the app
        </motion.h2>

        <motion.p variants={fadeUp} className="text-black mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis
          doloremque voluptatum, amet illum fuga natus.
        </motion.p>

        {/* Buttons (step-by-step) */}
        <motion.div
          variants={buttonsContainer}
          className="flex justify-center gap-4"
        >
          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-36"
            aria-label="Download on the App Store"
          >
            <img src={AppStorButton} alt="App Store" className="w-full" />
          </motion.button>

          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-36"
            aria-label="Get it on Google Play"
          >
            <img src={PlayStorButton} alt="Play Store" className="w-full" />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Promotion;
