import React from "react";
import Pyramids from "../assets/pyramids.jpg";
import Riydha from "../assets/riyadh.jpg";
import Luxor from "../assets/luxor.jpg";
import Turkey from "../assets/turkey.jpg";
import Dubai from "../assets/dubai.jpg";

function TrendingPlaces() {
  return (
    <div className="w-[90%] mx-auto mt-10 mb-10">
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-[var(--titles)] text-center">
          Trending Destination
        </h2>
        <p className="text-sm font-medium text-[--subtitle] text-center">
          Travellers searching for Egypt also booked these
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
        <div className="relative group overflow-hidden rounded-lg aspect-[16/9]">
          <img className="object-cover w-full h-full" src={Pyramids} alt="Cairo" />
          <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300 cursor-pointer">
            <h4 className="text-white text-4xl md:text-6xl font-bold">Cairo</h4>
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-lg aspect-[16/9]">
          <img className="object-cover w-full h-full" src={Riydha} alt="Riyadh" />
          <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300 cursor-pointer">
            <h4 className="text-white text-3xl md:text-5xl font-bold">Riyadh</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        <div className="relative group overflow-hidden rounded-lg aspect-[4/3]">
          <img className="object-cover w-full h-full" src={Luxor} alt="Luxor" />
          <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/40 group-hover:bg-black/70 transition duration-300 cursor-pointer">
            <h4 className="text-white text-2xl md:text-4xl font-bold">Luxor</h4>
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-lg aspect-[4/3]">
          <img className="object-cover w-full h-full" src={Turkey} alt="Turkey" />
          <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/70 transition duration-300 cursor-pointer">
            <h4 className="text-white text-2xl md:text-4xl font-bold">Turkey</h4>
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-lg aspect-[4/3]">
          <img className="object-cover w-full h-full" src={Dubai} alt="Dubai" />
          <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/70 transition duration-300 cursor-pointer">
            <h4 className="text-white text-2xl md:text-4xl font-bold">Dubai</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendingPlaces;
