import React, { useState } from "react";

const LoginUI = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const localCredentials = {
        email: "test@gmail.com",
        password: "test1234",
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.email !== localCredentials.email) {
            alert("Invalid Email");
            return;
        }
        if (formData.password !== localCredentials.password) {
            alert("Invalid Password");
            return;
        }

        alert("Login Successful 🚀");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black border-t-4 border-gray-800 pt-10 px-4">
            <div className="w-[360px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_40px_rgba(0,255,255,0.05)]">

                <h2 className="text-white text-2xl font-semibold text-center mb-6">
                    Welcome Back
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-transparent text-white placeholder-gray-400 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full bg-transparent text-white placeholder-gray-400 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
                    />

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold hover:opacity-90 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-gray-500 text-xs text-center mt-6">
                    Secure local login • No backend
                </p>
            </div>
        </div>
    );
};

export default LoginUI;
