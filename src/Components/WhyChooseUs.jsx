import React from "react";
import { useState } from "react";
import HotelOne from "../assets/Hotel_1.jpg";
import HotelTwo from "../assets/Hotel_2.jpg";
import HotelThree from "../assets/Hotel_3.jpg";
import HotelFour from "../assets/Hotel_4.jpg";
function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <div className="bg-[#1c352d] h-fit">
      <div>
        <h2 className="text-[65px] text-center pt-10 pb-10 text-white ">
          Why to Choose 
          <span className="text-white pl-2">
            <span className="text-[var(--button)] font-bold logo-font bg-[var(--titles)] ">
              Hotel
            </span>
            BS ?
          </span>
        </h2> 

      </div>

      <div className="flex flex-row gap-6 items-center justify-center  px-6 py-6 ">
        <button
          onClick={() => setActiveTab("tab1")}
          className={`text-xl   cursor-pointer px-6 py-1 rounded-lg transition-all duration-400
          
          ${
            activeTab === "tab1"
              ? "text-[var(--titles)] bg-[var(--button)]"
              : "text-[var(--button)]"
          }
          
          `}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab("tab2")}
          className={`text-xl   cursor-pointer px-6 py-1 rounded-lg transition-all duration-400
          
          ${
            activeTab == "tab2"
              ? "text-[var(--titles)] bg-[var(--button)]"
              : "text-[var(--button)]"
          }
          
          `}
        >
          DESERT
        </button>
        <button
          onClick={() => setActiveTab("tab3")}
          className={`text-xl   cursor-pointer px-6 py-1 rounded-lg transition-all duration-400
          
          ${
            activeTab === "tab3"
              ? "text-[var(--titles)] bg-[var(--button)] "
              : "text-[var(--button)]"
          }
          
          `}
        >
          COFFE
        </button> 

          <button
          onClick={()=> setActiveTab("tab4")}
          className={`text-xl   cursor-pointer px-6 py-1 rounded-lg transition-all duration-400
          ${activeTab === "tab4" 
          
          ? "text-[var(--titles)] bg-[var(--button)] "
          : "text-[var(--button)]"
        }
          `} >

            SERVICES
          </button>
      </div>

      {activeTab === "tab1" && (
        <div className="grid grid-cols-4 items-center justify-center gap-4   w-[80%] mx-auto mt-10 object-cover">
          <img className="relative w-[350px] h-[275px] " src={HotelOne} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px] " src={HotelOne} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
          <img
            className="relative w-[350px] h-[275px] object-cover"
            src={HotelThree}
            alt=""
          />
          <img
            className="relative w-[350px] h-[275px] object-cover"
            src={HotelFour}
            alt=""
          />
        </div>
      )}

      {activeTab === "tab2" && (
        <div className="grid grid-cols-4 items-center justify-center gap-4   w-[80%] mx-auto mt-10 object-cover">
          <img
            className="relative w-[350px] h-[275px] object-cover"
            src={HotelFour}
            alt=""
          />
          <img
            className="relative w-[350px] h-[275px] object-cover"
            src={HotelThree}
            alt=""
          />
          <img className="relative w-[350px] h-[275px] object-cover object-cover" src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px]" src={HotelOne} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover object-cover" src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px]" src={HotelOne} alt="" />
        </div>
      )}

      {activeTab === "tab3" && (
        <div className="grid grid-cols-4 items-center justify-center gap-4   w-[80%] mx-auto mt-10 object-cover  ">
          <img
            className="relative w-[350px] h-[275px] object-cover"
            src={HotelThree}
            alt=""
          />
          <img className="relative w-[350px] h-[275px] object-cover " src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelOne} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
          <img className="relative w-[350px] h-[275px] object-cover" src={HotelOne} alt="" />
        </div>
      )}

      {activeTab === "tab4" && (
               <div className="grid grid-cols-4 items-center justify-center gap-4   w-[80%] mx-auto mt-10 object-cover  ">
               <img
                 className="relative w-[350px] h-[275px] object-cover"
                 src={HotelThree}
                 alt=""
               />
               <img className="relative w-[350px] h-[275px] object-cover " src={HotelTwo} alt="" />
               <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
               <img className="relative w-[350px] h-[275px] object-cover" src={HotelOne} alt="" />
               <img className="relative w-[350px] h-[275px] object-cover" src={HotelTwo} alt="" />
               <img className="relative w-[350px] h-[275px] object-cover" src={HotelOne} alt="" />
             </div> 
      )}
    </div>
  );
}

export default WhyChooseUs;
