import React, { useState, useMemo } from "react";
import { hotels, assetImg } from "../assets/Hotels";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faStar,
  faLocationDot,
  faHouse,
  faMoneyBill1,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import SearchEngine from "../Components/SearchEngine";
import FilterSidebar from "../Components/FilterSidebar";

function HotelLists() {
  const navigate = useNavigate();

  const [category, setCategory] = useState([]);
  const [price, setPrice] = useState({ min: 0, max: 10000 });
  const [rating, setRating] = useState(null);
  const [sortBy, setSortBy] = useState("");

  const filteredHotels = useMemo(() => {
    let items = hotels;

    if (category.length > 0) {
      items = items.filter((h) => category.includes(h.category));
    }

    items = items.filter(
      (h) => h.pricePerNight >= price.min && h.pricePerNight <= price.max
    );

    if (rating) {
      items = items.filter((h) => h.rating >= rating);
    }

    if (sortBy === "highPrice")
      items = items.sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sortBy === "lowPrice")
      items = items.sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === "highRating")
      items = items.sort((a, b) => b.rating - a.rating);
    if (sortBy === "lowRating")
      items = items.sort((a, b) => a.rating - b.rating);

    return items;
  }, [category, price, rating, sortBy]);

  return (
    <>
      {/* HERO */}
      <div className="w-full relative">
        <img
          src={assetImg.Mekkah}
          alt="Mekkah"
          className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover object-center"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white px-4 text-center">
          <h5 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Find your next stay
          </h5>
          <p className="mt-2 text-sm sm:text-base md:text-lg">
            Search deals on hotels, homes, and much more...
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="my-6 px-4">
        <SearchEngine />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 w-[95%] lg:w-[80%] mx-auto mt-5">
        {/* FILTER */}
        <div className="w-full lg:w-[280px]">
          <FilterSidebar
            category={category}
            setCategory={setCategory}
            price={price}
            setPrice={setPrice}
            rating={rating}
            setRating={setRating}
          />
        </div>

        {/* HOTELS */}
        <div className="flex-1">
          {/* SORT */}
          <div className="flex justify-start lg:justify-end mb-4">
            <select
              className="w-full sm:w-auto text-sm sm:text-base px-3 py-2 bg-gray-200 rounded-lg cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="">Featured</option>
              <option value="highPrice">High Price</option>
              <option value="lowPrice">Low Price</option>
              <option value="highRating">High Rating</option>
              <option value="lowRating">Low Rating</option>
            </select>
          </div>

          {/* HOTEL GRID */}
          {filteredHotels.length === 0 ? (
            <p className="text-center text-sm">No hotels found</p>
          ) : (
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                md:grid-cols-3
                xl:grid-cols-4
                gap-4 sm:gap-5
              "
            >
              {filteredHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="shadow-lg rounded-lg hover:scale-[1.01] transition-transform duration-300 cursor-pointer flex flex-col"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden">
                    <img
                      src={hotel.featureImg}
                      alt={hotel.name}
                      className="object-cover w-full h-40 sm:h-44 md:h-48 rounded-t-lg"
                    />
                    <div className="absolute inset-0 flex justify-between items-start px-3 py-3">
                      <FontAwesomeIcon
                        icon={faHeart}
                        className="bg-black/40 p-2 rounded-full text-white hover:scale-110 transition-transform cursor-pointer"
                      />
                      <span
                        onClick={() => {
                          navigate(`/category/${hotel.category}`);
                          window.scrollTo(0, 0);
                        }}
                        className="bg-gray-800 text-white text-xs px-3 py-1 rounded-lg cursor-pointer"
                      >
                        {hotel.category}
                      </span>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex flex-col px-4 py-4">
                    <div className="flex items-center text-yellow-500 text-xs sm:text-sm mb-2">
                      <span className="text-gray-700 mr-2">
                        ({hotel.rating})
                      </span>
                      {[...Array(5)].map((_, i) => (
                        <FontAwesomeIcon
                          key={i}
                          icon={faStar}
                          className={
                            i < hotel.rating
                              ? "text-yellow-500"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                    <h4 className="text-base sm:text-lg font-bold flex items-center gap-2">
                      <FontAwesomeIcon icon={faHouse} /> {hotel.name}
                    </h4>

                    <p className="text-xs sm:text-sm font-medium text-gray-600 mt-1 flex items-center gap-2">
                      <FontAwesomeIcon icon={faLocationDot} />
                      {hotel.location.city}, {hotel.location.country}
                    </p>

                    <p className="text-sm sm:text-base font-bold text-gray-800 mt-2 flex items-center gap-2">
                      <FontAwesomeIcon icon={faMoneyBill1} />{" "}
                      {hotel.pricePerNight}
                      <span className="text-xs">EGP</span>
                    </p>

                    <button
                      className="mt-4 border rounded-lg bg-[var(--titles)] text-white w-full py-2 text-sm sm:text-base hover:scale-105 transition-all"
                      onClick={() => {
                        navigate(`/HotelDetails/${hotel._id}`);
                        window.scrollTo(0, 0);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HotelLists;
