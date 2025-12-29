import React from "react";
import DividerTwo from "../assets/divider.png";
import HotelOne from "../assets/Hotel_1.jpg";
import HotelTwo from "../assets/Hotel_2.jpg";
import HotelThree from "../assets/Hotel_3.jpg";
import HotelFour from "../assets/Hotel_4.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { hotels } from "../assets/Hotels";
import { useNavigate } from "react-router-dom";

// <div className="w-[350px] h-[275px] relative group overflow-hidden rounded-lg">
//   <img className="object-cover" src={HotelTwo} alt="" />
//   <div className="absolute bg-black inset-0 flex flex-col justify-center opacity-0 group-hover:opacity-75 text-left text-white px-4 space-y-7 cursor-pointer transition-all duration-400 ">
//     <h4 className="text-[#fff] text-2xl font-bold  ">
//       {" "}
//       Lorem ipsum dolor sit amet{" "}
//     </h4>
//     <p className="text-[#fff] text-[16px] font-medium">
//       consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
//       labore et dolore magna aliqua
//     </p>
//     <button className="flex flex-row items-center justify-center cursor-pointer ">
//       <p className="text-2xl ">
//         Take a Look
//         <FontAwesomeIcon icon={faEye} className="text-2xl " />
//       </p>
//     </button>
//   </div>
// </div>
// {/**Third  Card */}
// <div className="w-[350px] h-[275px] relative group overflow-hidden rounded-lg cursor-pointer">
//   <img className="object-cover" src={HotelThree} alt="" />
//   <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-75 bg-black space-y-7 text-left justify-center px-4 flex flex-col transition-all duration-400 ">
//     <h4 className="text-[#fff] text-2xl font-bold  ">
//       Lorem ipsum dolor sit amet
//     </h4>
//     <p className="text-[#fff] text-[16px] font-medium">
//       consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
//       labore et dolore magna aliqua
//     </p>
//     <button className="flex flex-row items-center justify-center cursor-pointer text-white ">
//       <p className="text-2xl ">
//         Take a Look
//         <FontAwesomeIcon icon={faEye} className="text-2xl " />
//       </p>
//     </button>
//   </div>
// </div>
// {/**Four Card */}
// <div className="relative group w-[350px] h-[275px] overflow-hidden rounded-lg cursor-pointer">
//   <img
//     className="w-[350px] h-[275px] object-cover"
//     src={HotelFour}
//     alt=""
//   />
//   <div className="absolute inset-0 bg-black opacity-0  group-hover:opacity-75 flex flex-col justify-center px-4 space-y-7 text-left transition-all duration-400 ">
//     <h4 className="text-[#fff] text-2xl font-bold  ">
//       Lorem ipsum dolor sit amet
//     </h4>
//     <p className="text-[#fff] text-[16px] font-medium">
//       consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
//       labore et dolore magna aliqua
//     </p>
//     <button className="flex flex-row items-center justify-center cursor-pointer text-white ">
//       <p className="text-2xl ">
//         Take a Look
//         <FontAwesomeIcon icon={faEye} className="text-2xl " />
//       </p>
//     </button>
//   </div>
// </div>
function Welcome() {
  const toHotels = useNavigate();
  return (
    <div className="mt-20">
      <div>
        <div className="flex flex-col items-center justify-center">
          <h2 className="xl:text-[85px] lg:text-[75px] md:text-[65px] text-[50px] h-10">
            Discover the
            <span className="text-black">
              <span className="text-[var(--button)] font-bold logo-font bg-[var(--titles)] ">
                Hotel
              </span>
              BS
            </span>
          </h2>
          <img className="w-85" src={DividerTwo} alt="" />
          <p className="w-1/2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in{" "}
          </p>
        </div>
      </div>
      <div className="grid xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2  grid-cols-1 items-center justify-center gap-5 mt-16 pb-10 h-fit xl:w-[85%] w-[90%] mx-auto">
        {/**First Card */}
        {hotels.slice(0, 4).map((item) => (
          <div className=" relative group w-[350px] h-[275px] overflow-hidden rounded-lg cursor-pointer">
            <img className="object-cover" src={item.featureImg} alt="" />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-75 flex  flex-col text-left justify-center text-white transition-all duration-400 px-4 space-y-7 ">
              <h4 className="text-[#fff] text-2xl font-bold  "> {item.name}</h4>
              <p className="text-[#fff] text-[16px] font-medium">
                {item.about}
              </p>
              <button onClick={() => toHotels(`/HotelDetails/${item._id}`)} className="flex flex-row items-center justify-center cursor-pointer bg-white text-black px-2 py-1 rounded-lg hover:scale-105 duration-500 ">
                <span className="text-2xl ">
                  Take a Look
                  <FontAwesomeIcon icon={faEye} className="text-2xl " />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => toHotels("/HotelLists")} className="bg-[var(--titles)] text-[var(--button)] px-6 py-2 rounded-lg font-semibold mx-auto block hover:scale-105 transition duration-300 cursor-pointer ">
        View All
      </button>
      <br></br>
    </div>
  );
}

export default Welcome;
