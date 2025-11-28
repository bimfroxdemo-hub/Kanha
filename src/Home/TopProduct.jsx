import React from "react";
import { Link } from "react-router-dom";

const ACCENT = "#6082B6";

const TopProduct = () => {
  const products = [
    { img: "/milk.png", title: "Fresh Milk", desc: "Pure and nutritious" },
    { img: "/paneer.png", title: "Premium Paneer", desc: "Soft and fresh" },
    { img: "/ghee.png", title: "Pure Ghee", desc: "Golden and aromatic" },
    { img: "/butter.png", title: "Fresh Butter", desc: "Creamy delight" },
    { img: "/curd.jpeg", title: "Creamy Curd", desc: "Smooth and tangy" },
    { img: "/lassi.png", title: "Sweet Lassi", desc: "Refreshing drink" },
  ];

  return (
    <div className="bg-[#FFF8E7] py-16 px-4 sm:px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2
          className="text-3xl font-bold"
          style={{ color: ACCENT }}
        >
          Our Top Products
        </h2>
        <p className="mt-2 text-gray-700" style={{ color: ACCENT }}>
          Discover our premium range of dairy products
        </p>
      </div>

      {/* Product Grid */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-8 
          sm:gap-10 
          max-w-6xl 
          mx-auto
        "
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="
              bg-white 
              rounded-xl 
              shadow-md 
              transition-all 
              duration-300 
              hover:-translate-y-2 
              hover:shadow-xl
            "
          >
            {/* IMAGE */}
            <img
              src={p.img}
              alt={p.title}
              className="
                w-full 
                h-44 
                sm:h-48 
                md:h-56 
                lg:h-48 
                object-cover 
                rounded-t-xl
              "
            />

            {/* TEXT SECTION */}
            <div className="p-5 text-center">
              <h3
                className="text-xl font-semibold"
                style={{ color: ACCENT }}
              >
                {p.title}
              </h3>
              <p
                className="mt-1"
                style={{ color: ACCENT }}
              >
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <Link
          to="/product"
          className="
            px-8 
            py-3 
            rounded-lg 
            font-medium 
            shadow-md 
            hover:shadow-xl 
            transition-all 
            duration-300
            text-white
          "
          style={{ backgroundColor: ACCENT }}
        >
          View All Products
        </Link>
      </div>
    </div>
  );
};

export default TopProduct;
