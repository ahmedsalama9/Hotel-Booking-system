import React from "react";
import {newsArticles} from '../assets/Hotels'

function News() {
  return (
    <div className=" min-h-screen py-16 px-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Latest News</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Stay updated with the latest happenings, announcements, and special events at our hotel.
        </p>
      </div>

      {/* News Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map((article, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          > 
            <div>
              <img src={article.img} alt="" className="rounded-lg" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-3 mt-4">
                {article.title}
              </h2>
              <p className="text-sm text-gray-500 mb-4 mt-4">{article.date}</p>
              <p className="text-gray-600 mb-6">{article.excerpt}</p>
            </div>
            <button className="text-blue-600 font-medium hover:underline self-start">
              Read More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;
