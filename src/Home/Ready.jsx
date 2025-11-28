import React from "react";
import { Link } from "react-router-dom";

const Ready = () => {
  return (
    <div className="w-full bg-[#5a92e0b6] py-16 px-6 text-center">
      
      <h1 className="text-3xl font-bold text-[#303983] tracking-wide">
        Ready to Experience Premium Dairy?
      </h1>

      <p className="text-gray-600 mt-3 max-w-xl mx-auto">
        Order now and get fresh dairy delivered to your doorstep every morning
      </p>

      <Link
        to="/order"
        className="
          inline-block mt-6 px-8 py-3 
          bg-[#303983] text-white font-medium 
          rounded-lg shadow-md 
          hover:bg-[#1f2a6f] hover:shadow-xl 
          transition-all duration-300
        "
      >
        Place Order
      </Link>
    </div>
  );
};

export default Ready;
