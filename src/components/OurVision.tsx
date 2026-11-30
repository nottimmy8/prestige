import React from "react";
import ceoImg from "../assets/ceo.JPEG";

const OurVision: React.FC = () => (
  <section id="our-vision" className="py-20 bg-[#F4EDE5] text-center">
    <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1">
        <img
          src={ceoImg}
          alt="CEO and Team"
          className="w-full h-auto object-cover rounded-md shadow-lg"
        />
      </div>
      <div className="flex-1 text-left md:text-right">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          OUR VISION
        </h2>
        <p className="text-lg md:text-xl leading-relaxed text-gray-700">
          To become one of Africa’s most respected creative production companies, recognized for creating exceptional visual experiences for brands, organizations, personalities, and stories that matter.
        </p>
      </div>
    </div>
  </section>
);

export default OurVision;
