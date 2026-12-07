import React from "react";
import ceoImg from "../assets/ceo.JPEG";
// import StatsGrid from "./StatsGrid"; // re-enable together with <StatsGrid /> below

const OurVision: React.FC = () => (
  <section id="our-vision" className="py-20 bg-[#F4EDE5] text-center">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1">
        <img
          src={ceoImg}
          alt="CEO and Team"
          className="w-full h-[400px] md:h-[600px] object-cover rounded-md shadow-xl"
        />
      </div>
      <div className="flex-1 text-left md:text-right">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          OUR VISION
        </h2>
        <p className="text-lg md:text-xl leading-relaxed text-gray-700">
          To become one of Africa’s most respected creative production
          companies, recognized for creating exceptional visual experiences for
          brands, organizations, personalities, and stories that matter.
        </p>
        <p className="font-bold text-base text-gray-700 uppercase mt-5">
          David Osundeyi
        </p>
        <p className="text-sm text-gray-700">CEO and Creative Director</p>

        {/* <StatsGrid align="right" className="mt-10 md:mt-12" /> */}
        {/* <p>
          We are Driven by creativity, quality, and storytelling that moves
          people and builds brands.
        </p> */}
      </div>
    </div>
  </section>
);

export default OurVision;
