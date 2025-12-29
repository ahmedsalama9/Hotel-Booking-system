import React from "react";
import { useNavigate } from "react-router-dom";
import { hotelCategories } from "../assets/Hotels";
function HotelCategories() {
  const toCategory = useNavigate();
  return (
    <div className="w-[95%] sm:w-[90%] mx-auto mt-8 sm:mt-10 mb-10">
      <div className="mt-10 sm:mt-16">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--titles)] text-center">
          Hotels By Categories
        </h2>
        <p className="text-xs sm:text-sm font-medium text-[--subtitle] text-center mt-1">
          Travellers searching also booked these
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 mt-8 sm:mt-10">
        {hotelCategories.map((i) => (
          <div
            key={i.id}
            className="relative group overflow-hidden rounded-xl aspect-[16/9]"
          >
            <button
              onClick={() => toCategory(`/category/${i.category}`)}
              className="w-full h-full"
            >
              <img
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                src={i.image}
                alt={i.category}
              />

              <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300 ">
                <h4 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                  {i.category}
                </h4>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HotelCategories;
