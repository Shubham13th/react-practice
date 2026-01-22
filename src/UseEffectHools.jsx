import React, { useEffect, useState } from "react";

const UseEffectHooks = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentData = data.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      {/* Glass Card */}
      <div
        className="w-full max-w-xl rounded-[28px] p-6
                   bg-white/10 backdrop-blur-3xl
                   border border-white/15
                   shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
      >
        <h2 className="text-white text-xl font-semibold text-center mb-5">
          useEffect API (Glass UI)
        </h2>

        {/* List */}
        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {currentData.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white/10 px-4 py-3
                         backdrop-blur-xl
                         border border-white/10"
            >
              <p className="text-white text-sm leading-snug">
                <span className="text-white/60">Title</span>
                <br />
                <span className="font-medium">{item.title}</span>
              </p>

              <p className="text-sm mt-1">
                <span className="text-white/60">Status:</span>{" "}
                <span
                  className={`font-medium ${
                    item.completed ? "text-green-400" : "text-orange-400"
                  }`}
                >
                  {item.completed ? "Completed" : "Pending"}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Pagination (iOS style bar) */}
        <div
          className="mt-6 flex items-center justify-between
                     rounded-2xl bg-white/10 px-4 py-3
                     backdrop-blur-xl border border-white/10"
        >
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                currentPage === 1
                  ? "text-white/40 bg-white/10 cursor-not-allowed"
                  : "bg-white text-black hover:bg-white/90"
              }`}
          >
            Prev
          </button>

          <span className="text-white/70 text-sm">
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                currentPage === totalPages
                  ? "text-white/40 bg-white/10 cursor-not-allowed"
                  : "bg-white text-black hover:bg-white/90"
              }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default UseEffectHooks;
