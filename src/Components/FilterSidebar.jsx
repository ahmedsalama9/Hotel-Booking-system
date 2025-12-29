import React, { useState } from "react";
import { hotels } from "../assets/Hotels";

function FilterSidebar() {
  return (
    <aside className="w-72 h-fit sticky top-6 p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
      {/* Header */}
      <h2 className="text-lg font-semibold mb-6 tracking-tight">Filters</h2>

      {/* Category */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
          Category
        </h3>

        <div className="space-y-3 text-sm">
          {hotels.map((itemCat, index) => (
            <div key={index} className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 accent-blue-600 focus:ring-2 focus:ring-blue-500"
                  value={itemCat.category}
                  onChange={(e) => setCatFilter(e.target.value)}
                />
                <span className="text-gray-700 group-hover:text-blue-600 transition">
                  {itemCat.category}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-6"></div>

      {/* Price */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
          Price Range
        </h3>

        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Min"
            className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <span className="text-gray-400">—</span>

          <input
            type="number"
            placeholder="Max"
            className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-6"></div>

      {/* Ratings */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
          Ratings
        </h3>

        <div className="space-y-3 text-sm">
          {hotels.map((itemRating) => (
            <div key={itemRating.id}>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  className="h-4 w-4 accent-blue-600 focus:ring-2 focus:ring-blue-500"
                  value={itemRating.rating}
                />
                <span className="text-gray-700 group-hover:text-blue-600 transition">
                  {itemRating.rating}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      <button className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 text-sm font-semibold hover:from-blue-700 hover:to-blue-600 transition-all shadow-md hover:shadow-lg active:scale-[0.98]">
        Apply Filters
      </button>
    </aside>
  );
}

export default FilterSidebar;
