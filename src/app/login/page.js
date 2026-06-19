"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = async () => {

    try {

      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data.success) {

        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login successful!");

        router.push("/dashboard");

      } else {

        alert(data.message);

      }

    } catch (error) {

      alert("Something went wrong!");

    }

  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md border border-gray-700 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-900 border border-gray-700"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-lg bg-gray-900 border border-gray-700"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-purple-600 p-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Login
        </button>

        <p className="text-center mt-6 text-gray-400">
          Don't have an account?{" "}
          <Link href="/register" className="text-purple-400">
            Register
          </Link>
        </p>

      </div>

    </main>
  );
}