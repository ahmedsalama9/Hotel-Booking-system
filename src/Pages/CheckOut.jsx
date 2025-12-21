import React from "react";
import { useNavigate } from "react-router-dom";
import { hotels } from "../assets/Hotels";
import { useBooking } from "../Context/Booking";

function CheckOut() {
  const pay = useNavigate();

  const { booking, removeBooking } = useBooking();
  console.log("CheckOut booking state:", booking);

  return (
    <div className="max-w-[80%] mx-auto p-4 mt-20">
      <table className="min-w-full border border-slate-300 rounded-lg overflow-hidden">
        <thead className="bg-[var(--titles)]   ">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold text-white  border-b">
              Hotel Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-white  border-b">
              Hotel Price / Night
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-white  border-b">
              Guest Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-white  border-b">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {booking.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-4 text-slate-600">
                No Hotels are Added!
              </td>
            </tr>
          ) : (
            booking.map((hotel, index) => (
              <tr key={index} className="odd:bg-white even:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-800">
                  {hotel.name}
                </td>
                <td className="px-4 py-3 text-sm text-slate-600">
                  {hotel.pricePerNight + "EGY"}
                </td>
                <td className="px-4 py-3 text-sm text-slate-800">
                  {hotel.guestName}
                </td>
                <td className="px-4 py-3 flex flex-row gap-3">
                  <button
                    onClick={() => removeBooking(index)}
                    className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <button
        onClick={() => pay("/Payment")}
        className="bg-[var(--titles)] text-[var(--text)] px-10 py-3 rounded-lg mt-13 cursor-pointer hover:bg-[var(--subtitles)] hover:text-[var(--titles)]  
      font-bold text-xl duration-300 transition-all"
      >
        Process To Payment
      </button>
    </div>
  );
}

export default CheckOut;
