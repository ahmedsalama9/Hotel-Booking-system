import React from "react";
import { hotels } from "../assets/Hotels";

function FilterSidebar({
  category,
  setCategory,
  price,
  setPrice,
  rating,
  setRating,
}) {
  const categories = [...new Set(hotels.map((h) => h.category))];
  const ratings = [...new Set(hotels.map((h) => h.rating))].sort();

  const toggleCategory = (value) => {
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  return (
    <aside className="w-72 relative top-6 p-6">
      {/* CATEGORY */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 bg-[var(--titles)] py-1 px-2 text-white rounded-sm">
          Category
        </h3>
        {categories.map((cat) => (
          <label key={cat} className="flex gap-2">
            <input
              type="checkbox"
              checked={category.includes(cat)}
              onChange={() => toggleCategory(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* PRICE */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 bg-[var(--titles)] py-1 px-2 text-white rounded-sm">
          Price
        </h3>
        <input
          type="number"
          placeholder="Min"
          value={price.min}
          className="border  p-1 rounded-lg"
          onChange={(e) => setPrice({ ...price, min: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Max"
          value={price.max}
          className="border  p-1 rounded-lg mt-5"
          onChange={(e) => setPrice({ ...price, max: Number(e.target.value) })}
        />
      </div>

      {/* RATING */}
      <div>
        <h3 className="text-sm font-semibold mb-3 bg-[var(--titles)] py-1 px-2 text-white rounded-sm">
          Rating
        </h3>
        {ratings.map((rate) => (
          <label key={rate} className="flex gap-2">
            <input
              type="radio"
              name="rating"
              checked={rating === rate}
              onChange={() => setRating(rate)}
            />
            {rate}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default FilterSidebar;
