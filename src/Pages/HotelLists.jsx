import React from "react";
import { assetImg, hotels } from "../assets/Hotels";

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
  const hotelProperyNavgate = useNavigate();
  return (
    <>
      <div className="w-full relative group overflow-hidden">
        <img
          src={assetImg.Mekkah}
          alt="Mekkah"
          className="w-full h-[400px] object-cover object-center "
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white ">
          <h5 className="text-4xl font-semibold">Find your next stay</h5>
          <p className="mt-2 text-lg">
            Search deals on hotels, homes, and much more...
          </p>
        </div>
      </div>
      <div>
        <SearchEngine />
      </div>
      <div className="w-[60%] mx-auto">
        {/***************top section(serach enging,  list/grid toggle , number of hotel found, sort by  ) ****************/}
        <div>
          <div className="mx-auto mt-5">
            <select className="text-xl px-11 py-2 bg-[#eee] overflow-hidden rounded-lg cursor-pointer">
              <option value="">Featured</option>
              <option value="">High Price</option>
              <option value="">Low Price</option>
              <option value="">High Rating </option>
              <option value="">Low Rating</option>
            </select>
          </div>
        </div>
        {/************Main Content********************* */}
        <div className="flex items-center gap-4 mt-6 p-4 ">
          {/**************** filter side bar *****************/}
          <div className="flex-1  ">
            <FilterSidebar />
          </div>
          {/********************hotels**************************** */}

          <div className="flex-2 ">
            {hotels.map((item, index) => (
              <div
                key={index._id}
                className="shadow-lg rounded-lg w-full  hover:scale-101 transition-transform duration-300 flex flex-row mt-4 cursor-pointer"
              >
                {/*********** hotel img ***********/}
                <div className="relative overflow-hidden">
                  <img
                    src={item.featureImg}
                    alt={item.name}
                    className="object-cover w-[280px] h-48 rounded-xl border border-[var(--titles)]"
                  />
                  <div className="absolute inset-0 flex flex-row-reverse items-start justify-between px-4 py-3 text-white">
                    <FontAwesomeIcon
                      icon={faHeart}
                      className="bg-black/40 p-2 rounded-full hover:scale-110 transition-transform cursor-pointer"
                    />
                    <span
                      onClick={() => {
                        hotelProperyNavgate(`/category/${item.category}`);
                        scrollTo(0, 0);
                      }}
                      className="bg-[var(--titles)] text-[var(--text)] text-xs px-3 py-1 rounded-lg"
                    >
                      {item.category}
                    </span>
                  </div>
                </div>

                {/*********** hotel details ***********/}
                <div className="flex flex-col px-4 py-6">
                  <div className="flex items-center text-yellow-500 text-sm mb-2">
                    <span className="text-gray-700 mr-2">({item.rating})</span>
                    {[...Array(5)].map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} />
                    ))}
                  </div>

                  <h4 className="text-lg font-bold text-[var(--titles)] flex items-center gap-2">
                    <FontAwesomeIcon icon={faHouse} /> {item.name}
                  </h4>

                  <p className="text-sm font-medium text-gray-600 mt-1 flex items-center gap-2">
                    <FontAwesomeIcon icon={faLocationDot} />
                    {item.location.city}, {item.location.country}
                  </p>

                  <p className="text-sm font-bold text-[var(--titles)] mt-2 flex items-center gap-2">
                    <FontAwesomeIcon icon={faMoneyBill1} /> {item.pricePerNight}{" "}
                    <span className="text-xs">EGP</span>
                  </p>

                  <button
                    className=" border mt-4 rounded-lg  bg-[var(--titles)] text-[var(--text)]  w-34 h-10 hover:scale-105 cursor-pointer duration-400 transition-all"
                    onClick={() => {
                      hotelProperyNavgate(`/HotelDetails/${item._id}`);
                      scrollTo(0, 0);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default HotelLists;
