"use client";
import React from "react";

const laptops = [
  { id: 1, name: "MacBook Pro 16\"", price: "$2400", img: "/aa.jpeg" },
  { id: 2, name: "Dell XPS 15", price: "$2000", img: "/dd.jpeg" },
  { id: 3, name: "HP Spectre x360", price: "$1800", img: "/gg.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-pink-200 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-800 mb-8">
        Welcome to Our Laptop Store
      </h1>

      {/* Laptop Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {laptops.map((laptop) => (
          <div
            key={laptop.id}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={laptop.img}
              alt={laptop.name}
              className="w-40 h-40 mx-auto mb-4 rounded"
            />
            <h2 className="text-lg font-semibold">{laptop.name}</h2>
            <p className="text-gray-600">{laptop.price}</p>
            <button className="mt-3 bg-red-800 text-white px-4 py-2 rounded hover:bg-red-800">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
