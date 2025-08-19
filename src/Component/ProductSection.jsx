import React from "react";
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

const ProductSection = () => {
  return (
    <div className="container mx-auto py-10 px-4">
      {/* Heading */}
      <div className="max-w-2xl mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Fresh and <span className="text-yellow-600">Tasty coffee</span>
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
          reprehenderit eum ducimus, distinctio cum eaque totam voluptatem ex
          dolorem fuga.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {ProductList.map((product) => (
          <div
            key={product.id}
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
