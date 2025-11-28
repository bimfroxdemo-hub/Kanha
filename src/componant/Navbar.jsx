import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-between items-center 
        px-6 py-5 z-50 transition-all duration-300
        ${
          open || isScrolled
            ? "bg-white shadow-md"
            : "bg-transparent md:bg-white md:shadow-md"
        }
        `}
      >
        {/* Logo */}
        <img
          src="/Kanha_Dairy_Logo1.png"
          alt="logo"
          className="w-[150px] transition-all duration-300"
        />

        {/* Desktop Center Menu - ALWAYS VISIBLE */}
        <div
          className={`hidden md:flex gap-10 text-lg font-medium text-[#303983]
            absolute left-1/2 transform -translate-x-1/2
          `}
        >
          <Link className="hover:text-black" to="/">Home</Link>
          <Link className="hover:text-black" to="/about">About</Link>
          <Link className="hover:text-black" to="/product">Product</Link>
          <Link className="hover:text-black" to="/contact">Contact</Link>
        </div>

        {/* Desktop ORDER NOW — ALWAYS VISIBLE NOW */}
        <Link
          to="/order"
          className={`hidden md:inline-flex items-center gap-2 transition-all duration-300
            rounded-full px-5 py-2 text-sm font-semibold
            bg-gradient-to-r from-[#ffb347] via-[#ff8c42] to-[#ff5f6d]
            text-white shadow-lg shadow-orange-200 border border-orange-200
            hover:shadow-xl hover:scale-[1.03]
          `}
        >
          <span>Order Now</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl transition-all duration-300 text-[#303983]"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden fixed top-[70px] left-0 w-full bg-white z-40
          transition-all duration-300 overflow-hidden shadow-md
          ${open ? "h-[50vh] opacity-100" : "h-0 opacity-0"}
        `}
      >
        <div className="flex flex-col items-center text-[#303983] text-xl font-medium py-6">
          <Link to="/" onClick={() => setOpen(false)} className="py-3 w-full text-center hover:bg-gray-100">Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="py-3 w-full text-center hover:bg-gray-100">About</Link>
          <Link to="/product" onClick={() => setOpen(false)} className="py-3 w-full text-center hover:bg-gray-100">Product</Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="py-3 w-full text-center hover:bg-gray-100">Contact</Link>

          {/* Mobile ORDER NOW */}
          <Link
            to="/order"
            onClick={() => setOpen(false)}
            className="
              mt-5 inline-flex items-center justify-center gap-2
              rounded-full px-8 py-3 text-xl font-semibold
              bg-gradient-to-r from-[#ffb347] via-[#ff8c42] to-[#ff5f6d]
              text-white shadow-lg shadow-orange-200 border border-orange-200
              hover:scale-[1.05] transition-transform duration-200
            "
          >
            <span>Order Now</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
