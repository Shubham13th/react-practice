import React, { useState } from "react";

const Pagination = () => {
  const users = [
    "User 1", "User 2", "User 3", "User 4", "User 5",
    "User 6", "User 7", "User 8", "User 9", "User 10",
    "User 11", "User 12"
  ];

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = currentPage * itemsPerPage;

  const currentItems = users.slice(startIndex, endIndex);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-[#020617] via-[#1e293b] to-[#0f172a] p-4">

      {/* Glass Card */}
      <div className="w-full max-w-md rounded-3xl 
                      bg-white/10 backdrop-blur-xl 
                      border border-white/20 
                      shadow-2xl p-8 text-center">

        <h1 className="text-3xl font-semibold text-white">
          📄 Pagination
        </h1>

        {/* List */}
        <ul className="my-6 space-y-2">
          {currentItems.map((user, index) => (
            <li
              key={index}
              className="rounded-lg bg-white/15 
                         border border-white/10 
                         px-4 py-2 text-white"
            >
              {user}
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-xl 
                       bg-white/20 backdrop-blur-md 
                       border border-white/30 
                       text-white transition 
                       disabled:opacity-40 
                       hover:bg-white/30"
          >
            Prev
          </button>

          <span className="text-white/80 font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-xl 
                       bg-white/20 backdrop-blur-md 
                       border border-white/30 
                       text-white transition 
                       disabled:opacity-40 
                       hover:bg-white/30"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
