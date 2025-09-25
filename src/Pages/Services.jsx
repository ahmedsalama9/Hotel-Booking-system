import React from "react";
import { services, assetImg } from "../assets/Hotels";

function Services() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Header with Background Image */}
      <div
        className="relative h-72 md:h-96 flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url(${assetImg.Lux})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50 bg-opacity-50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            {" "}
            Our Hotel Services
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            We provide premium services tailored to make your stay elegant,
            comfortable, and unforgettable.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>

              {/* Divider */}
              <div className="w-12 h-1 bg-blue-500 mx-auto mb-4 rounded"></div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
