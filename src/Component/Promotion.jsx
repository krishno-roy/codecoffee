import React from "react";
import BannerImage from "../assets/coffee-cover-IQUjwOYO.jpg";
import PlayStorButton from "../assets/play_store-DbkwCeg2.png";
import AppStorButton from "../assets/app_store-BqgDInZP.png";

const Promotion = () => {
  return (
    <div
      className="relative container mx-auto min-h-[400px] md:min-h-[300px] lg:min-h-[350px] rounded-2xl flex items-center justify-end px-6 lg:px-16"
      style={{
        backgroundImage: `url(${BannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Content Section */}
      <div className="text-center max-w-lg p-6 rounded-xl">
        <h2 className="text-2xl md:text-4xl font-bold text-black mb-4">
          Download the app
        </h2>
        <p className="text-black mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis
          doloremque voluptatum, amet illum fuga natus.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button className="w-36">
            <img src={AppStorButton} alt="App Store" className="w-full" />
          </button>
          <button className="w-36">
            <img src={PlayStorButton} alt="Play Store" className="w-full" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Promotion;
