import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";
import PaymentImage from "../assets/credit-cards-JstMMRFE.webp";

const Footer = () => {
  return (
    <footer className="bg-[#ec8004] py-10 px-6 mt-30 text-white">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Brand Info */}
        <div>
          <h1 className="text-2xl font-bold mb-4">Coders Cafe</h1>
          <p className="text-sm mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum ea
            ratione quidem libero, praesentium ab atque? Quidem maxime, numquam
            dolores.
          </p>
          <ul className="flex flex-col gap-2">
            <li className="flex items-center gap-2 text-lg font-bold">
              <FaPhoneAlt />
              <span>+8801738612417</span>
            </li>
            <li className="flex items-center gap-2 text-lg font-bold">
              <FaMapMarkedAlt />
              <span>Nilphamari, Rangpur, Dhaka</span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="/" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="/" className="hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/" className="hover:underline">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Social + Payment */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Follow Us</h2>
          <ul className="flex gap-4 mb-6">
            <li className="p-2 bg-white text-yellow-500 rounded-full hover:bg-gray-800 transition">
              <FaFacebookF />
            </li>
            <li className="p-2 bg-white text-yellow-500 rounded-full hover:bg-gray-800 transition">
              <FaInstagram />
            </li>
            <li className="p-2 bg-white text-yellow-500 rounded-full hover:bg-gray-800 transition">
              <FaTwitter />
            </li>
          </ul>
          <div>
            <h2 className="text-2xl font-bold mb-2">Payment Methods</h2>
            <img src={PaymentImage} alt="payment methods" className="w-40" />
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-black mt-10 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Coders Cafe. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
