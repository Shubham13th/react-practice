import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[360px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_40px_rgba(0,255,255,0.06)]">

        <h1 className="text-center text-2xl font-semibold text-white mb-6">
          Counter
        </h1>

        <p className="text-center text-6xl font-bold text-cyan-400 mb-8">
          {count}
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleDecrement}
            className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/10 transition"
          >
            −
          </button>

          <button
            onClick={handleReset}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-black font-medium hover:opacity-90 transition"
          >
            Reset
          </button>

          <button
            onClick={handleIncrement}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-medium hover:opacity-90 transition"
          >
            +
          </button>
        </div>

      </div>
    </div>
  );
};

export default Counter;
