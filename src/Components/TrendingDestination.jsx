import React from "react";

import { Link, useNavigate } from "react-router-dom";
import { hotels, Destination } from "../assets/Hotels";
function TrendingPlaces() {
  const cityMoreBtn = useNavigate();



  return (
    <div className="w-[95%] sm:w-[90%] mx-auto mt-8 sm:mt-10 mb-10">
  <div className="mt-10 sm:mt-16">
    <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--titles)] text-center">
      Trending Destination
    </h2>
    <p className="text-xs sm:text-sm font-medium text-[--subtitle] text-center mt-1">
      Travellers searching also booked these
    </p>
  </div>

  <div className="
    grid 
    grid-cols-1 
    sm:grid-cols-2 
    md:grid-cols-3 
    lg:grid-cols-4 
    xl:grid-cols-5 
    gap-3 sm:gap-4 
    mt-8 sm:mt-10
  ">
    {Destination.map((i) => (
      <div
        key={i.id}
        className="relative group overflow-hidden rounded-xl aspect-[16/9]"
      >
        <button
          onClick={() => cityMoreBtn(`/city/${i.city}`)}
          className="w-full h-full"
        >
          <img
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
            src={i.image}
            alt={i.title}
          />

          <div className="
            flex flex-col items-center justify-center 
            absolute inset-0 
            bg-black/30 
            group-hover:bg-black/60 
            transition duration-300
          ">
            <h4 className="
              text-white 
              text-2xl 
              sm:text-3xl 
              md:text-4xl 
              lg:text-5xl 
              font-bold
            ">
              {i.title}
            </h4>
          </div>
        </button>
      </div>
    ))}
  </div>
</div>
  );
}

export default TrendingPlaces;
