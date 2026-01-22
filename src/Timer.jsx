import React, { useEffect, useState } from "react";

const Timer = () => {
  const [curTime, setCurTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#020617] p-4">
      
      {/* Glass Card */}
      <div className="w-full max-w-md rounded-3xl border border-white/20 
                      bg-white/10 backdrop-blur-xl shadow-2xl 
                      p-8 text-center">

        <h1 className="text-3xl font-semibold text-white tracking-wide">
          ⏳ Timer
        </h1>

        <div className="mt-6 text-2xl font-mono text-white/90">
          {curTime}
        </div>

        <p className="mt-4 text-sm text-white/60">
          Live system time
        </p>
      </div>
    </div>
  );
};

export default Timer;
