import React, { useState } from "react";
import { IoReorderThreeSharp } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="container mx-auto flex justify-between items-center py-6 px-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="text-yellow-600">Code</span> Coffee
          </h1>
        </div>
        <div
          className="text-4xl text-white cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <IoReorderThreeSharp />
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-yellow-500 shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <IoClose
            className="text-3xl cursor-pointer text-black"
            onClick={() => setIsOpen(false)}
          />
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col gap-6 p-6 text-white text-lg font-semibold">
          <li>
            <a href="/" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="/about" onClick={() => setIsOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="/menu" onClick={() => setIsOpen(false)}>
              Menu
            </a>
          </li>
          <li>
            <a href="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
