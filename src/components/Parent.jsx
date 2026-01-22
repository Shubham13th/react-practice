import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [message, setMessage] = useState("Waiting for child...");

  const handleMessageFromChild = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[420px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-[0_0_40px_rgba(0,255,255,0.06)] text-white">

        <h2 className="text-xl font-semibold text-center mb-4">
          Parent Component
        </h2>

        <p className="text-center text-cyan-400 mb-6">
          {message}
        </p>

        <Child sendDataToParent={handleMessageFromChild} />
      </div>
    </div>
  );
};

export default Parent;
