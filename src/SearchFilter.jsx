import React, { useState } from "react";

const SearchFilter = () => {
  const cars = [
    "toyota",
    "Tata",
    "Mahindra",
    "Honda",
    "hyundai",
    "bmw",
    "mercedes",
  ];

  const [data, setData] = useState("");

  const filteredCar = cars.filter((car) =>
    car.toLowerCase().includes(data.toLowerCase())
  );

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] p-4">

      {/* Glass Card */}
      <div className="w-full max-w-md rounded-3xl 
                      bg-white/10 backdrop-blur-xl 
                      border border-white/20 
                      shadow-2xl p-8">

        <h1 className="text-3xl font-semibold text-white text-center">
          🔍 Search Filter
        </h1>

        {/* Input */}
        <input
          type="text"
          value={data}
          placeholder="Search car brand..."
          onChange={(e) => setData(e.target.value)}
          className="mt-6 w-full rounded-xl 
                     bg-white/20 backdrop-blur-md 
                     border border-white/30 
                     px-4 py-3 text-white 
                     placeholder-white/60 
                     outline-none focus:ring-2 
                     focus:ring-indigo-400"
        />

        {/* List */}
        <ul className="mt-6 space-y-2">
          {filteredCar.length > 0 ? (
            filteredCar.map((item, index) => (
              <li
                key={index}
                className="rounded-lg bg-white/15 
                           px-4 py-2 text-white 
                           border border-white/10"
              >
                {item}
              </li>
            ))
          ) : (
            <p className="text-center text-white/60">
              No results found
            </p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default SearchFilter;
