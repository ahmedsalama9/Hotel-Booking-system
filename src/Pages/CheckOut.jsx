import { hotels } from "../assets/Hotels";
import PaymentBtn from "../Components/PaymentBtn";
import { useBooking } from "../Context/Booking";

function CheckOut() {
  const { booking, removeBooking } = useBooking();
 

  return (
    <div className="w-[95%] md:w-[85%] xl:w-[80%] mx-auto p-4 mt-20">
      {/* TABLE WRAPPER */}
      <div className="overflow-x-auto rounded-lg border border-slate-300">
        <table className="min-w-full text-sm">
          <thead className="bg-[var(--titles)]">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap">
                Hotel Name
              </th>
              <th className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap">
                Price / Night
              </th>
              <th className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap">
                Guest Name
              </th>
              <th className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {booking.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-slate-600 text-sm"
                >
                  No Hotels are Added!
                </td>
              </tr>
            ) : (
              booking.map((hotel, index) => (
                <tr
                  key={index}
                  className="odd:bg-white even:bg-slate-50 hover:bg-slate-100 transition"
                >
                  <td className="px-4 py-3 text-slate-800 whitespace-nowrap">
                    {hotel.name}
                  </td>

                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                    {hotel.pricePerNight} EGY
                  </td>

                  <td className="px-4 py-3 text-slate-800 whitespace-nowrap">
                    {hotel.guestName}
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeBooking(index)}
                      className="
                        px-3 py-1
                        text-xs sm:text-sm
                        bg-red-600 text-white
                        rounded-md
                        hover:bg-red-700
                        transition
                        w-full sm:w-auto
                      "
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAYMENT BUTTON */}
      <div className="mt-6 flex justify-end">
        <PaymentBtn />
      </div>
    </div>
  );
}

export default CheckOut;
