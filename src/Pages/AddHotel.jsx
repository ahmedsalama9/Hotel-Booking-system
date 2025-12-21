import React from "react";

function AddHotel() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form
        action=""
        className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-md space-y-5"
      >
        <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
          Add New Hotel
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Hotel Name"
          required
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

        <input
          type="number"
          name="price"
          placeholder="Price per night"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

        <input
          type="text"
          name="owner"
          placeholder="Owner Name"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />

        <input
          type="tel"
          name="contactInfo"
          placeholder="Contact Number"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="file"
          name="image"
          className="w-full cursor-pointer rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-600 hover:file:bg-blue-100 transition"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3 text-sm font-semibold text-white hover:from-blue-700 hover:to-blue-600 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          Add Hotel
        </button>
      </form>
    </div>
  );
}

export default AddHotel;
