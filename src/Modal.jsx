import React from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center 
                    bg-black/40 backdrop-blur-sm p-4">

      {/* Glass Modal */}
      <div className="relative w-full max-w-md rounded-3xl 
                      bg-white/15 backdrop-blur-xl 
                      border border-white/20 
                      shadow-2xl p-6 text-white">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 
                     rounded-full bg-white/20 
                     backdrop-blur-md px-3 py-1 
                     text-white hover:bg-white/30 
                     transition"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-4">
          {title}
        </h2>

        {/* Content */}
        <div className="text-white/90">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
