import React, { useState } from "react";
import HotelOne from "../assets/Hotel_1.jpg";
import HotelTwo from "../assets/Hotel_2.jpg";
import HotelThree from "../assets/Hotel_3.jpg";
import HotelFour from "../assets/Hotel_4.jpg";

function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <div className="bg-[#1c352d] py-10">
      {/* Title */}
      <h2 className="text-center text-white 
        text-3xl sm:text-4xl md:text-5xl xl:text-[65px]
        pb-10">
        Why to Choose
        <span className="pl-2">
          <span className="text-[var(--button)] font-bold logo-font bg-[var(--titles)] px-2">
            Hotel
          </span>
          BS ?
        </span>
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center px-4">
        {["tab1", "tab2", "tab3", "tab4"].map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 sm:px-6 py-1 rounded-lg
              text-sm sm:text-base md:text-lg xl:text-xl
              transition-all duration-300
              ${
                activeTab === tab
                  ? "bg-[var(--button)] text-[var(--titles)]"
                  : "text-[var(--button)]"
              }`}
          >
            {["All", "DESERT", "COFFE", "SERVICES"][i]}
          </button>
        ))}
      </div>

      {/* TAB 1 */}
      {activeTab === "tab1" && (
        <div className="grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          gap-4 w-[90%] xl:w-[80%] mx-auto mt-10">
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelOne} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px]" src={HotelOne} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelThree} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelFour} />
        </div>
      )}

      {/* TAB 2 */}
      {activeTab === "tab2" && (
        <div className="grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          gap-4 w-[90%] xl:w-[80%] mx-auto mt-10">
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelFour} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelThree} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px]" src={HotelOne} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px]" src={HotelOne} />
        </div>
      )}

      {/* TAB 3 */}
      {activeTab === "tab3" && (
        <div className="grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          gap-4 w-[90%] xl:w-[80%] mx-auto mt-10">
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelThree} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelOne} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelOne} />
        </div>
      )}

      {/* TAB 4 */}
      {activeTab === "tab4" && (
        <div className="grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          gap-4 w-[90%] xl:w-[80%] mx-auto mt-10">
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelThree} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelOne} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelTwo} />
          <img className="w-full h-[200px] sm:h-[240px] lg:h-[275px] object-cover" src={HotelOne} />
        </div>
      )}
    </div>
  );
}

export default WhyChooseUs;
