import React from "react";
import { FiCalendar, FiStar, FiSmile } from "react-icons/fi";

const EventSection = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 via-white to-blue-50 border-y border-blue-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-semibold">
              <FiCalendar className="w-4 h-4" />
              Event & Party Service
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              We also cater for your special occasions
            </h2>

            <p className="text-gray-600 text-sm md:text-base">
              Planning a celebration? We’re available for weddings, birthdays,
              private parties, corporate gatherings, and all kinds of
              celebrations with fresh, high-quality dairy products.
            </p>

            <div className="flex flex-wrap gap-2 mt-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-100 px-3 py-1 text-xs md:text-sm text-blue-800">
                <FiStar className="w-4 h-4" />
                Weddings
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-100 px-3 py-1 text-xs md:text-sm text-blue-800">
                <FiSmile className="w-4 h-4" />
                Birthdays & Parties
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-blue-100 px-3 py-1 text-xs md:text-sm text-blue-800">
                <FiCalendar className="w-4 h-4" />
                Corporate Events
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 md:p-8 space-y-4">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">
              Need dairy for your next event?
            </h3>

            <p className="text-gray-600 text-sm md:text-base">
              Share your event date, guest count, and product requirements,
              and our team will design a custom dairy plan perfect for your
              celebration.
            </p>

            <ul className="text-sm md:text-sm text-gray-700 space-y-2 list-disc list-inside">
              <li>Bulk orders for milk, curd, paneer, butter and ghee</li>
              <li>Special packaging and early-morning delivery</li>
              <li>Flexible quantities for small and large gatherings</li>
            </ul>

            <p className="text-sm text-gray-500">
              Mention “Event Booking” in the subject when you fill the contact
              form above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
