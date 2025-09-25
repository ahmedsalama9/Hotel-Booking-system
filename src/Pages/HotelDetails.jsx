import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { hotels } from "../assets/Hotels";
import { useBooking } from "../Context/Booking";

function HotelDetails() {
  const { id } = useParams();
  const [sliding, setSliding] = useState(0);
  const [msgShown, setMsgShown] = useState(false);
 
  const hotelNav = useNavigate();
  const { booking, addBooking } = useBooking();
  console.log("HotelDetails booking state:", booking);

  const hotelProperty = hotels.find((hotel) => hotel._id === id);


  if (!hotelProperty) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
        <p className="text-lg mb-4">
          No information available for now. You can contact us for more details.
        </p>
        <button className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-500 transition">
          Contact us
        </button>
      </div>
    );
  }

  //next btn
  const nextSliding = () => {
    setSliding(((prev) => prev + 1) % hotelProperty.image.length);
  };

  //prev btn
  const prevSliding = () => {
    setSliding(
      (prev) =>
        (prev - 1 + hotelProperty.image.length) % hotelProperty.image.length
    );
  };

  return (
    <div className="min-h-screen w-[80%] mx-auto">
      <div className="flex gap-4 my-4">
        <button
          onClick={nextSliding}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
        >
          next
        </button>
        <button
          onClick={prevSliding}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
        >
          prev
        </button>
      </div>

      <div className="w-full h-[500px] md:h-96 flex justify-center items-center">
        <img
          className="h-[450px] mt-15 pb-5 w-full object-cover rounded-lg "
          src={hotelProperty.image[sliding]}
          alt=""
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 mt-13">
        <h1 className="text-3xl font-bold mb-2">{hotelProperty.name}</h1>
        <p className="text-gray-600 mb-6">
          {hotelProperty.location.city}, {hotelProperty.location.country}
        </p>

        <div className="flex items-center gap-6 mb-6">
          <span className="text-lg font-semibold">{hotelProperty.rating}</span>
          <span className="text-lg font-semibold">
            ${hotelProperty.pricePerNight}{" "}
            <span className="text-gray-500">/ night</span>
          </span>
        </div>

        <p className="text-gray-700 mb-8 leading-relaxed">
          {hotelProperty.about}
        </p>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Address</h2>
          <p className="text-gray-700">{hotelProperty.location.address}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Amenities</h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hotelProperty.amenities.map((amenity, idx) => (
              <li
                key={idx}
                className="p-3 border rounded-md text-center text-gray-700 bg-white"
              >
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <button
          onClick={()=>{ 
            console.log("hotel add:", hotelProperty);
            addBooking(hotelProperty);
            setMsgShown(true);
            hotelNav("/CheckOut");
          } }
            className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition"
          >
            Book Now
          </button>
          {msgShown && (
            <p className="mt-4 bg-[var(--titles)] text-[var(--text)] text-center w-fit px-10 py-3 rounded-lg ">Thank you for Choosing us !, you're moving forward !</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
