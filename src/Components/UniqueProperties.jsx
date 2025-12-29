import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faStar,
  faLocationDot,
  faHouse,
  faMoneyBill1,
} from "@fortawesome/free-solid-svg-icons";
import { hotels } from "../assets/Hotels";

import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { useNavigate } from "react-router-dom";

function UniqueProperties() {
  const hotelNavBtnH = useNavigate();
  return (
    <div className="w-[90%] mx-auto">
      {/*  Title */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-semibold text-[var(--titles)]">
          Our top unique properties
        </h2>
        <p className="text-sm font-medium text-[--subtitle]">
          From castles and villas to boats and igloos, we've got it all
        </p>
      </div>

      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={30}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        grabCursor={true}
        className="mt-12"
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView:4,
          },
        }}
      >
        {hotels.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="shadow-lg rounded-lg w-[280px] mx-auto hover:scale-101 transition-transform duration-300">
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
                  <span className="bg-[var(--titles)] text-[var(--text)] text-xs px-3 py-1 rounded-lg">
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
                  onClick={() => {
                    hotelNavBtnH(`/HotelDetails/${item._id}`);
                    scrollTo(0, 0);
                  }}
                  className="bg-[var(--titles)] w-fit mx-auto text-[var(--text)] px-4 py-1 mt-6 mb-6 rounded-lg cursor-pointer"
                >
                  Book Now !
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default UniqueProperties;
