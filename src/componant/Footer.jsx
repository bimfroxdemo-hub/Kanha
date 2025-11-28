import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer className="bg-[#F7F5EB] pt-12 pb-6 px-6 lg:px-20">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          
          {/* Logo */}
          <div className="flex flex-col gap-4 md:w-1/3 text-center md:text-left items-center md:items-start">
            <img
              src="Kanha_Dairy_Logo1.png"
              alt="Kanha Dairy"
              className="w-[250px]"
            />
            <h2 className="text-2xl font-bold text-[#1675A9]">Kanha Dairy</h2>
            <p className="text-gray-700 leading-relaxed max-w-sm">
          Delivering purity, freshness, and premium dairy quality from our farmers to your 
home — trusted by millions across India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:w-1/3 text-center md:text-left flex flex-col items-center md:items-start">
            <h3 className="text-xl font-semibold mb-4 text-[#1675A9]">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-700 text-center md:text-left">
              <li>
                <Link to="/" onClick={goTop} className="hover:text-[#D4AF37] duration-300">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" onClick={goTop} className="hover:text-[#D4AF37] duration-300">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/product" onClick={goTop} className="hover:text-[#D4AF37] duration-300">
                  Products
                </Link>
              </li>

              <li>
                <Link to="/contact" onClick={goTop} className="hover:text-[#D4AF37] duration-300">
                  Contact
                </Link>
              </li>

              <li>
                <Link to="/order" onClick={goTop} className="hover:text-[#D4AF37] duration-300">
                  Order Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:w-1/3 text-center md:text-left flex flex-col items-center md:items-start">
            <h3 className="text-xl font-semibold mb-4 text-[#1675A9]">Contact Us</h3>

            <div className="space-y-2 text-gray-700 text-sm md:text-base">
              <p className="flex items-start gap-2 justify-center md:justify-start">
                <span>📍</span>
                B-6, Sai Poojan Residency<br />
                Godadra, Udhana, Surat<br />
                Gujarat 395012
              </p>

              <p className="flex items-center gap-2 justify-center md:justify-start">
                <span>📞</span>
                <a href="tel:+919016875914" className="hover:text-[#D4AF37] duration-300">
                  +91 90168 75914
                </a>
              </p>

              <p className="flex items-center gap-2 justify-center md:justify-start">
                <span>✉</span>
                <a href="mailto:upadhyaysubhansh4@gmail.com" className="hover:text-[#D4AF37] duration-300 break-all">
                  upadhyaysubhansh4@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 text-center border-t border-gray-300 pt-4 text-gray-600 text-sm">
          © {new Date().getFullYear()} <span className="font-semibold">Kanha Dairy</span>. All Rights Reserved.
          <br />

          {/* ⭐ Added MADE BY BIMFROX with link */}
          <span className="text-gray-700">
            Made by{" "}
            <a
              href="https://www.bimfrox.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-green-600 font-semibold"
            >
              BIMFROX
            </a>
          </span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
