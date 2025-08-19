import React from "react";
import Navbar from "./Navbar";
import HeroProductImage from "../assets/black-Dl2umTo2.png";
import HeroBg from "../assets/bg-slate-CF7-1x4s.png";
const Hero = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      {/* Dark Overlay for text visibility */}
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      {/* Navbar */}
      <div className="z-50 relative">
        <Navbar />
      </div>

      {/* Hero Text Section */}
      <div className="container mx-auto  z-10 min-h-screen flex flex-col justify-center px-6 absolute pt-30">
        <h1 className="text-[#f1dabf] text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
          Blvck <br />
          Tumbler
        </h1>

        <div className="flex flex-col md:flex-row justify-between gap-10 mt-10 md:mt-40 ">
          {/* Left */}
          <div className="text-[#f1dabf] max-w-lg text-center md:text-left  p-8">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
              Black Lifestyle Lovers,
            </h3>
            <p className="mt-4 text-sm md:text-base lg:text-lg leading-relaxed">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus
              aspernatur, cumque eos neque dolorem architecto deserunt quis
              voluptatibus in quisquam quia ducimus
            </p>
          </div>

          {/* Right */}
          <div className="text-[#f1dabf] max-w-lg text-center md:text-left z-50 p-8">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
              Blvck Tumbler
            </h3>
            <p className="mt-4 text-sm md:text-base lg:text-lg leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
              aspernatur, Delectus aspernatur, Delectus aspernatur, Delectus
              aspernatur
            </p>
          </div>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative z-0 mt-10 flex justify-center">
        <img
          src={HeroProductImage}
          alt="Hero Product"
          className="w-52 md:w-72 lg:w-[400px] drop-shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Hero;
