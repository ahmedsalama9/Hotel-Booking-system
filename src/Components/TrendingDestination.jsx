import React from "react";

import { Link, useNavigate } from "react-router-dom";
import { hotels, Destination } from "../assets/Hotels";
function TrendingPlaces() {
  const cityMoreBtn = useNavigate();



  return (
    <div className="w-[90%] mx-auto mt-10 mb-10">
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-[var(--titles)] text-center">
          Trending Destination
        </h2>
        <p className="text-sm font-medium text-[--subtitle] text-center">
          Travellers searching also booked these
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-10">
        {Destination.map((i) => (
          <div
            key={i.id}
            className="relative group overflow-hidden rounded-lg aspect-[16/9]"
          >
            <button onClick={() => cityMoreBtn(`/city/${i.city}`)}>
              <img
                className="object-cover w-full h-full"
                src={i.image}
                alt="Cairo"
              />

              <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300 cursor-pointer">
                <h4 className="text-white text-4xl md:text-6xl font-bold">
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
