import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function CTA() { 
  const hotelNavBtn = useNavigate();
  return (
    <div className="w-[90%] mx-auto mt-20">
      <div className="relative bg-gradient-to-r from-[var(--titles)] to-blue-600 text-white rounded-2xl shadow-lg p-10 flex flex-col items-center justify-center text-center overflow-hidden">
        
        <div className="absolute inset-0 bg-[var(--titles)] opacity-20 blur-3xl"></div>

        <h2 className="text-3xl md:text-4xl font-bold relative z-10">
          Ready to Book Your Next Adventure?
        </h2>
        <p className="text-lg text-white/90 mt-3 mb-6 relative z-10">
          Discover unique hotels, resorts, and villas at the best prices.
        </p>

        <button 
        
        onClick={()=>{
          hotelNavBtn("/HotelLists");
          scrollTo(0,0);
        }}
        className="flex items-center gap-2 bg-white text-[var(--titles)] font-semibold  cursor-pointer px-6 py-3 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-300 relative z-10">
          Get Started
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
}

export default CTA;
