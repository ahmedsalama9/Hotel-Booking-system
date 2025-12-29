import React from "react";
import { useNavigate } from "react-router-dom";
import { hotelCategories } from "../assets/Hotels";
function HotelCategories() {
  const toCategory = useNavigate();
  return (
    <div className="w-[90%] mx-auto mt-10 mb-10">
      <div className="mt-16">
        <h2 className="text-3xl font-semibold text-[var(--titles)] text-center">
          Hotels By Categories
        </h2>
        <p className="text-sm font-medium text-[--subtitle] text-center">
          Travellers searching also booked these
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-10">
        {hotelCategories.map((i) => (
          <div
            key={i.id}
            className="relative group overflow-hidden rounded-lg aspect-[16/9]"
          >
            <button onClick={() => toCategory(`/category/${i.category}`)}>
              <img
                className="object-cover w-full h-full"
                src={i.image}
                alt="Cairo"
              />

              <div className="flex flex-col items-center justify-center absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-300 cursor-pointer">
                <h4 className="text-white text-4xl md:text-6xl font-bold">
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
