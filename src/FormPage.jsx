import React, { useState } from "react";

const FormPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted with data:", formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <div className="w-[420px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_40px_rgba(0,255,255,0.06)]">

                <h1 className="text-white text-2xl font-semibold text-center mb-6">
                    Assignment 4
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3
                         text-white placeholder-gray-400 focus:outline-none
                         focus:border-cyan-400 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3
                         text-white placeholder-gray-400 focus:outline-none
                         focus:border-cyan-400 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600
                       text-black font-semibold hover:opacity-90 transition"
                    >
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
};

export default FormPage;
