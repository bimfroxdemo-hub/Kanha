import React from "react";
import Value from "../componant/Value";
import { FaSmileBeam, FaShieldAlt, FaTruck } from "react-icons/fa";
import { GiFarmer } from "react-icons/gi";
import Meta from "../Seo/Meta";

const ACCENT = "#6082B6";
const CARD_BG = "#EEE7DC";

const About = () => {
  return (
    <>
      <Meta
        title="About Kanha Dairy — Trusted Fresh Dairy Brand in Surat"
        description="About Kanha Dairy..."
        canonical="https://yourdomain.com/about"
        ogImage="https://you/a/og-about.jpg"
      />

      <div className="bg-[#FFF8E7]">

        {/* HERO SECTION */}
        <div className="relative w-full">
          <img
            src="https://res.cloudinary.com/duji9wpsp/image/upload/v1763975132/4_jy1oxo.png"
            alt="About Kanha Dairy"
            className="w-full h-[300px] object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/30 px-4">
            <h1 className="text-4xl sm:text-5xl text-white font-bold">
              About Kanha Dairy
            </h1>
            <p className="text-white text-lg mt-2">
              Bringing farm-fresh goodness to your table since 2025
            </p>
          </div>
        </div>

        {/* CONTENT WRAPPER */}
        <div className="max-w-6xl mx-auto px-6 lg:px-4 py-12 lg:py-16 space-y-12 lg:space-y-16">

          {/* OUR STORY */}
          <section className="bg-white/60 rounded-2xl md:rounded-3xl shadow-sm p-6 sm:p-8">
            <h2
              className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-5"
              style={{ color: ACCENT }}
            >
              Our Story
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Kanha Dairy was born from a simple vision: to deliver the purest,
              freshest dairy products directly from our farms to your family's table.
              What started as a small dairy cooperative has grown into a trusted name.
              <br /><br />
              Our commitment begins at our partner farms, where happy cows graze on
              natural pastures. We use modern processing techniques while preserving
              traditional values of purity and freshness.
            </p>
          </section>

          {/* MISSION & VISION GRID */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

            {/* Mission */}
            <div
              className="rounded-2xl md:rounded-3xl shadow-sm p-6 sm:p-7"
              style={{ backgroundColor: CARD_BG }}
            >
              <h2 className="text-2xl font-semibold mb-3 sm:mb-4" style={{ color: ACCENT }}>
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                To provide families with the highest quality dairy products,
                ensuring nutrition, taste, and freshness. Supporting farmers and
                maintaining ethical, sustainable practices.
              </p>
            </div>

            {/* Vision */}
            <div
              className="rounded-2xl md:rounded-3xl shadow-sm p-6 sm:p-7"
              style={{ backgroundColor: CARD_BG }}
            >
              <h2 className="text-2xl font-semibold mb-3 sm:mb-4" style={{ color: ACCENT }}>
                Our Vision
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                To become the most loved dairy brand by setting new benchmarks
                in quality and customer delight. Every household should trust
                Kanha Dairy for daily dairy needs.
              </p>
            </div>

          </section>

          {/* WHY PEOPLE TRUST US */}
          <section className="text-center">
            <h2
              className="text-2xl sm:text-3xl font-bold mb-3"
              style={{ color: ACCENT }}
            >
              Why People Trust Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mb-8">
              From farm to home, every step is monitored with care so you enjoy
              dairy that is safe, pure, and honestly made.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">

              {/* Card 1 */}
              <div
                className="rounded-2xl p-6 text-center shadow-md hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-2"
                style={{ backgroundColor: CARD_BG }}
              >
                <FaSmileBeam className="text-4xl mx-auto mb-3" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold" style={{ color: ACCENT }}>Happy Families</h3>
                <p className="text-gray-600 mt-2 text-sm">Loved by families who choose freshness every day.</p>
              </div>

              {/* Card 2 */}
              <div
                className="rounded-2xl p-6 text-center shadow-md hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-2"
                style={{ backgroundColor: CARD_BG }}
              >
                <FaShieldAlt className="text-4xl mx-auto mb-3" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold" style={{ color: ACCENT }}>Assured Quality</h3>
                <p className="text-gray-600 mt-2 text-sm">Stringent quality checks for every batch we process.</p>
              </div>

              {/* Card 3 */}
              <div
                className="rounded-2xl p-6 text-center shadow-md hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-2"
                style={{ backgroundColor: CARD_BG }}
              >
                <GiFarmer className="text-4xl mx-auto mb-3" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold" style={{ color: ACCENT }}>Farmer First</h3>
                <p className="text-gray-600 mt-2 text-sm">Empowering Indian dairy farmers with fair pricing.</p>
              </div>

              {/* Card 4 */}
              <div
                className="rounded-2xl p-6 text-center shadow-md hover:shadow-xl 
                transition-all duration-300 hover:-translate-y-2"
                style={{ backgroundColor: CARD_BG }}
              >
                <FaTruck className="text-4xl mx-auto mb-3" style={{ color: ACCENT }} />
                <h3 className="text-lg font-semibold" style={{ color: ACCENT }}>Fresh Delivery</h3>
                <p className="text-gray-600 mt-2 text-sm">Efficient cold-chain delivery for peak freshness.</p>
              </div>

            </div>
          </section>

          {/* OUR VALUES */}
          <section>
            <Value />
          </section>

        </div>
      </div>
    </>
  );
};

export default About;
