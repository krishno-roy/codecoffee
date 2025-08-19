import React from "react";
import MapImage from "../assets/world-map-CpXg2haz.png";

const Contact = () => {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-10">
      <div className="w-full max-w-6xl">
        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-8">
          Buy our products from anywhere
        </h1>

        {/* Content Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Form */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Enter Your Name"
                className="border border-gray-300 px-4 py-3 rounded w-full focus:ring-2 focus:ring-yellow-500 outline-none"
              />
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="border border-gray-300 px-4 py-3 rounded w-full focus:ring-2 focus:ring-yellow-500 outline-none"
              />
              <input
                type="text"
                placeholder="Enter Your Country Name"
                className="border border-gray-300 px-4 py-3 rounded w-full focus:ring-2 focus:ring-yellow-500 outline-none"
              />
              <input
                type="text"
                placeholder="Enter Your Zip Code"
                className="border border-gray-300 px-4 py-3 rounded w-full focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Button full width below */}
            <button className="bg-yellow-500 py-3 px-4 mt-6 text-white font-bold rounded w-full hover:bg-yellow-600 transition">
              Order Now
            </button>
          </div>

          {/* Map Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={MapImage}
              alt="World Map"
              className="w-full max-w-md lg:max-w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
