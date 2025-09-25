import React from "react";
import { useNavigate } from "react-router-dom";
import HeroImg from "../assets/one.png";
 
function Hero() { 
  const hotelNavBtn = useNavigate();

  return (
    <section className="relative w-full h-screen ">
      {/* Background Image */}
      <img
        src={HeroImg}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#000000c9]"></div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-center space-y-7 px-6">
        <h2 className="text-[var(--text)] text-[45px] font-bold">
          Discover the Future of Luxury Stays
        </h2>
        <p className="text-[var(--button)] text-[25px] max-w-2xl">
          Experience a world where elegance meets innovation. <br />
          Redefining comfort, technology, and hospitality.
        </p>
        <button 
        onClick={()=>hotelNavBtn("/HotelLists")}
        
        className="bg-[var(--button)] text-[var(--titles)] text-xl px-10 py-3 rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
          Explore the World !
        </button>
      </div>
    </section>
  );
}

export default Hero;
