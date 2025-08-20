import React from "react";
import { motion } from "framer-motion";
import ProductImage1 from "../assets/coffee1-Cf01rm9W.png";
import ProductImage2 from "../assets/coffee3-DipYPMyo.png";

const ProductList = [
  {
    id: 1,
    ProductName: "Black Coffee",
    Discription: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    ProductImage: ProductImage1,
  },
  {
    id: 2,
    ProductName: "Hot Coffee",
    Discription: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    ProductImage: ProductImage2,
  },
  {
    id: 3,
    ProductName: "Cold Coffee",
    Discription: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    ProductImage: ProductImage1,
  },
];

// Variants
const zoomIn = {
  hidden: { scale: 0.5, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.3 },
  },
};

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25, delayChildren: 0.5 },
  },
};

const productItem = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const ProductSection = () => {
  return (
    <div className="container mx-auto py-10 px-4">
      {/* Heading */}
      <div className="max-w-2xl mx-auto text-center mb-10">
        <motion.h2
          variants={zoomIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="text-3xl md:text-4xl font-bold text-black mb-4"
        >
          Fresh and <span className="text-yellow-600">Tasty coffee</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="text-gray-600 text-sm md:text-base"
        >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
          reprehenderit eum ducimus, distinctio cum eaque totam voluptatem ex
          dolorem fuga.
        </motion.p>
      </div>

      {/* Products Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {ProductList.map((product) => (
          <motion.div
            key={product.id}
            variants={productItem}
            className="bg-white p-6 rounded-xl hover:shadow-xl transition duration-300"
          >
            <div className="text-center">
              <img
                src={product.ProductImage}
                alt={product.ProductName}
                className="w-40 h-40 mx-auto object-contain mb-4"
              />
              <h2 className="text-xl md:text-2xl text-yellow-600 font-bold mb-2">
                {product.ProductName}
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                {product.Discription}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProductSection;
