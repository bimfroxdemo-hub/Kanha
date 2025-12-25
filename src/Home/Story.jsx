import React from "react";

const Story = () => {
  return (
    <>
      {/* Google Fonts Import */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

          .custom-title {
            font-family: 'Poppins', sans-serif;
          }
        `}
      </style>

      {/* Background */}
      <div className="bg-[#FFF8E7] py-16 px-4 sm:px-8 lg:px-20">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-10">

            {/* Step 1 */}
            <div className="relative pl-8 sm:pl-10 border-l-4 border-[#D4AF37]">
              <div className="absolute -left-[7px] top-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#D4AF37]"></div>

              <p className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug custom-title whitespace-normal">
                <span className="text-gray-700 leading-relaxed">
                  India’s Most Trusted & Globally Recognized{" "}
                </span>
                <span className="text-[#D4AF37]">
                 Dairy Product wholesale & retail shop
                </span>
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative pl-8 sm:pl-10 border-l-4 border-[#D4AF37]">
              <div className="absolute -left-[7px] top-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#D4AF37]"></div>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed custom-title">
             Kanha Dairy Products is known for its purity, quality, and freshness. We provide fresh milk and premium dairy products to our customers every day, with no compromise on quality.


              </p>
            </div>

            {/* Step 3 */}
            <div className="relative pl-8 sm:pl-10 border-l-4 border-[#D4AF37]">
              <div className="absolute -left-[7px] top-1 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#D4AF37]"></div>

              <p className="text-gray-700 text-base sm:text-lg leading-relaxed custom-title">
               We follow high dairy standards and work with a trusted dairy supply network to deliver products that are nutritious, hygienic, and great in taste. Whether wholesale or retail, our commitment remains the same — to supply pure, safe, and consistently fresh dairy products to every customer.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="girl.png"
              alt="girl"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-xl rounded-lg"
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default Story;
