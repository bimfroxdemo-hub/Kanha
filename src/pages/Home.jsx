import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa"; 
import Header from "../Home/Header";
import Story from "../Home/Story";
import TopProduct from "../Home/TopProduct";
import TopDairyBrand from "../Home/TopDairyBrand";
import Ready from "../Home/Ready";
import Meta from "../Seo/Meta";

const Home = () => {
  return (
    <>
      <Meta 
        title="Kanha Dairy - Fresh & Pure Dairy Products"
        description="Kanha Dairy brings 100% pure, fresh milk, paneer, ghee, curd and more directly from farms. Trusted by thousands of families."
        canonical="https://yourdomain.com/"
        ogImage="https://yourdomain.com/og-home.jpg"
      />

      <div className="w-full overflow-hidden">

        {/* ⭐ MOBILE ONLY — FIXED WHATSAPP STYLE BUTTON */}
        <Link
          to="/order"
          className="
            fixed right-3 bottom-12 z-[9999]
            bg-gradient-to-r from-green-400 via-green-500 to-green-600
            text-white shadow-lg shadow-green-500/50
            rounded-full h-16 w-16 flex items-center justify-center
            hover:scale-110 transition-transform duration-200
            md:hidden
          "
        >
          <FaWhatsapp className="text-4xl" />
        </Link>

        {/* HERO SECTION */}
        <section className="w-full">
          <Header />
        </section>

        {/* STORY SECTION */}
        <section className="w-full">
          <Story />
        </section>

        {/* TOP PRODUCT SECTION */}
        <section className="w-full">
          <TopProduct />
        </section>

        {/* TOP DAIRY BRAND SECTION */}
        <section className="w-full">
          <TopDairyBrand />
        </section>

        {/* READY SECTION */}
        <section className="w-full">
          <Ready />
        </section>

      </div>
    </>
  );
};

export default Home;
