import React, { useState, useEffect } from "react";

const ConditionalDisableButton = () => {
  const [isDisabled, setIsDisabled] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    const isFormValid =
      formData.name && formData.email && formData.address;
    setIsDisabled(!isFormValid);
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted with data:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      {/* Glass Card */}
      <div
        className="w-full max-w-md rounded-3xl p-8
                   bg-white/10 backdrop-blur-2xl
                   border border-white/20
                   shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
      >
        <h2 className="text-2xl font-semibold text-center text-white mb-8">
          Contact Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-white/10 text-white placeholder-white/60
                       px-4 py-3 rounded-xl border border-white/20
                       focus:outline-none focus:border-white/40 transition"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-white/10 text-white placeholder-white/60
                       px-4 py-3 rounded-xl border border-white/20
                       focus:outline-none focus:border-white/40 transition"
          />

          {/* Address */}
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full bg-white/10 text-white placeholder-white/60
                       px-4 py-3 rounded-xl border border-white/20
                       focus:outline-none focus:border-white/40 transition"
          />

          {/* Button */}
          <button
            type="submit"
            disabled={isDisabled}
            className={`w-full py-3 rounded-xl font-semibold transition-all
              ${
                isDisabled
                  ? "bg-white/20 text-white/50 cursor-not-allowed"
                  : "bg-white text-black hover:bg-white/90"
              }`}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ConditionalDisableButton;
