import React, { useState } from "react";

const RoleBasedUI = () => {
  const [role, setRole] = useState("user"); // 'admin' | 'user'

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-[420px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white">

        <h2 className="text-2xl font-semibold text-center mb-4">
          Role Based UI
        </h2>

        {/* Role Switch (Demo Purpose) */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setRole("user")}
            className={`px-4 py-2 rounded-lg border ${
              role === "user"
                ? "bg-cyan-500 text-black"
                : "border-white/20 text-white"
            }`}
          >
            User
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`px-4 py-2 rounded-lg border ${
              role === "admin"
                ? "bg-cyan-500 text-black"
                : "border-white/20 text-white"
            }`}
          >
            Admin
          </button>
        </div>

        {/* USER UI */}
        {role === "user" && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-cyan-400">
              User Dashboard
            </h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>✔ View Profile</li>
              <li>✔ Browse Products</li>
              <li>✔ Place Orders</li>
            </ul>
          </div>
        )}

        {/* ADMIN UI */}
        {role === "admin" && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-red-400">
              Admin Dashboard
            </h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>⚙ Manage Users</li>
              <li>⚙ Add / Edit Products</li>
              <li>⚙ View Reports</li>
            </ul>
          </div>
        )}

      </div>
    </div>
  );
};

export default RoleBasedUI;
