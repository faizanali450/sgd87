"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-red-700 mb-6 tracking-tight">
        Step Into Style with SneakX 👟
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Discover premium sneakers designed for comfort, performance, and style.  
        From streetwear to sports, SneakX has the perfect pair for every step.
      </p>

    
      <div className="relative w-50 h-50 mx-auto rounded-3xl overflow-hidden shadow-2xl border border-red-300">
        <img
          src="shoes.jpg"
          alt="Sneakers Collection"
          
          className="object-cover"
          
        />
      </div>


      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <button className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition">
          Shop Sneakers
        </button>
        <button className="border border-red-600 px-8 py-3 rounded-full text-red-600 hover:bg-red-600 hover:text-white transition">
          Explore Collection
        </button>
      </div>
    </section>
  );
};

export default HomePage;
