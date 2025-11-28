import React from "react";

const Value = () => {
  const values = [
    {
      title: "Quality First",
      desc: "Every product undergoes stringent quality checks before it reaches your home. ",
    },
    {
      title: "Farmer Support",
      desc: "We work closely with local farmers, ensuring fair prices and sustainable opportunities. ",
    },
    {
      title: "Sustainability",
      desc: "From eco-friendly farming practices to efficient delivery systems, we prioritize the environment at every step. ",
    },
  ];

  return (
    <div className="bg-[#FFF8E7] py-5 px-6">
      {/* Heading */}
      <h1 className="text-center text-3xl font-bold text-[#303983]">
        Our Values
      </h1>

      {/* Values Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-10">
        {values.map((value, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
          >
            <h2 className="text-xl font-semibold text-[#303983] mb-2">
              {value.title}
            </h2>
            <p className="text-gray-600">{value.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Value;
