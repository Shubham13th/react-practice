import React, { useState } from "react";

const Displaylist = () => {
  const name = ["Aniket", "Rohan", "Sanket", "Sujal", "Akash"];
  const [list, setList] = useState(name);

  const handleDelete = (index) => {
    const newName = list.filter((_, i) => i !== index);
    setList(newName);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[420px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-[0_0_40px_rgba(0,255,255,0.06)]">

        <h1 className="text-white text-xl font-semibold text-center mb-6">
          Display List
        </h1>

        <ul className="space-y-3">
          {list.map((element, index) => (
            <li
              key={index}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <span className="text-white font-medium">{element}</span>

              <button
                onClick={() => handleDelete(index)}
                className="px-3 py-1 rounded-lg text-sm font-medium
                           bg-gradient-to-r from-red-500 to-pink-500
                           text-black hover:opacity-90 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {list.length === 0 && (
          <p className="text-gray-400 text-sm text-center mt-6">
            No names left
          </p>
        )}
      </div>
    </div>
  );
};

export default Displaylist;
