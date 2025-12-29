import React from "react";
import { useParams } from "react-router-dom";
import { hotels } from "../assets/Hotels";
function Cities() {
  const { city } = useParams();
  const getCity = hotels.filter((item) => item.location.city === city);

  return (
    <div>
      <h1 className="text-3xl mt-10 font-bold text-center mb-10 capitalize">
        {city} Hotels
      </h1>
      {getCity.length === 0 ? (
        <div>
          <p className="text-center text-gray-500 text-lg">
            No Hotels are Found
          </p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto space-y-6">
          {getCity.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden"
            >
              {/* Image */}
              <div className="sm:w-72 w-full h-65 sm:h-auto">
                <img
                  src={item.featureImg}
                  alt={item.name}
                  className="w-72 h-68 object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  {/* Category */}
                  <span className="inline-block mb-2 text-xs font-semibold text-white bg-[var(--titles)]/50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>

                  {/* Name */}
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    {item.name}
                  </h2>

                  {/* Location */}
                  <p className="text-sm text-gray-500 mb-3">
                    {item.location.address}, {item.location.city},{" "}
                    {item.location.country}
                  </p>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                    {item.about}
                  </p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2">
                    {item.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className="text-xs text-[var(--text)] bg-[var(--subtitles)] px-3 py-1 rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <div className="mt-5">
                  <button
                    className="border rounded-lg bg-[var(--titles)] text-[var(--text)] px-6 py-2 text-sm font-semibold hover:scale-105 transition"
                    onClick={() => {
                      hotelProperyNavgate(`/HotelDetails/${item._id}`);
                      scrollTo(0, 0);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cities;
