"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  const handleLogin = async () => {
    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      window.location.href = `/dashboard?name=${encodeURIComponent(
        data.name
      )}&role=${data.role}`;
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-2">
          ElevateBox
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Document Workflow Management System
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Login
        </button>

        <div className="mt-8 border rounded-xl p-4 bg-gray-50">
          <h2 className="font-bold text-lg mb-3 text-gray-800">
            Demo Accounts
          </h2>

          <div className="space-y-2 text-gray-700">
            <p>
              👑 <strong>Admin:</strong> admin@test.com
            </p>

            <p>
              ✍️ <strong>Author:</strong> author@test.com
            </p>

            <p>
              ✅ <strong>Reviewer:</strong> reviewer@test.com
            </p>

            <p>
              👀 <strong>Viewer:</strong> viewer@test.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}