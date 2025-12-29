import React, { useState } from "react";
import { hotels } from "../assets/Hotels";

function SearchEngine() {
  const [search, setSearch] = useState({
    city: "",
    hotelName: "",
    checkIn: "",
    checkOut: "",
    guest: "",
    price: "",
  });

  return (
    <section className="p-6 relative -top-30 xl:w-[60%] lg:w-[60%] md:w-[80%] w-[90%] mx-auto">
      {hotels.length > 0 ? (
        <form
          action=""
          className="bg-white shadow-lg rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div className="flex flex-col">
            <label htmlFor="City" className="mb-1 font-medium text-gray-700">
              City / Location
            </label>
            <input
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              type="text"
              name="City"
              id="City"
              placeholder="Enter the City/Location"
              required
            />
          </div>

          {/* Hotel Name */}
          <div className="flex flex-col">
            <label
              htmlFor="Hotel-Name"
              className="mb-1 font-medium text-gray-700"
            >
              Hotel Name (Optional)
            </label>
            <input
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              type="text"
              name="Hotel-Name"
              id="Hotel-Name"
              placeholder="Hotel Name (Optional)"
            />
          </div>

          {/* Check-in */}
          <div className="flex flex-col">
            <label
              htmlFor="Check-in"
              className="mb-1 font-medium text-gray-700"
            >
              Check-in
            </label>
            <input
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              type="date"
              name="Check-in"
              id="Check-in"
              required
            />
          </div>

          {/* Check-out */}
          <div className="flex flex-col">
            <label
              htmlFor="Check-out"
              className="mb-1 font-medium text-gray-700"
            >
              Check-out
            </label>
            <input
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              type="date"
              name="Check-out"
              id="Check-out"
              required
            />
          </div>

          {/* Guest Number */}
          <div className="flex flex-col">
            <label htmlFor="Guest" className="mb-1 font-medium text-gray-700">
              Guest Number
            </label>
            <input
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              type="number"
              name="Guest"
              id="Guest"
              min="1"
              required
            />
          </div>

          {/* Price Range */}
          <div className="flex flex-col">
            <label
              htmlFor="Price"
              className="mb-1 font-medium text-gray-700"
            >
              Price Range
            </label>
            <input
              className="text-[var(--titles)] cursor-pointer"
              type="range"
              name="Price"
              id="Price"
              min="50"
              max="500"
            />
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="w-30 bg-[var(--titles)] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[var(--subtitles)] transition cursor-pointer"
            >
              Search!
            </button>
          </div>
        </form>
      ) : (
        <p className="text-center text-gray-500">No Hotels are Found</p>
      )}
    </section>
  );
}

export default SearchEngine;
