import React from "react";

const Child = ({ sendDataToParent }) => {
  return (
    <div className="mt-4 text-center">

      <h3 className="text-white text-lg font-medium mb-4">
        Child Component
      </h3>

      <button
        onClick={() => sendDataToParent("Message sent from Child! 🚀")}
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600
                   text-black font-semibold hover:opacity-90 transition
                   shadow-[0_0_20px_rgba(0,255,255,0.2)]"
      >
        Send Data to Parent
      </button>

    </div>
  );
};

export default Child;
