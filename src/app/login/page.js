import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md border border-gray-700 rounded-xl p-8">

        <h1 className="text-4xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-gray-900 border border-gray-700"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 rounded-lg bg-gray-900 border border-gray-700"
        />

        <Link href="/dashboard">
        <button className="w-full bg-purple-600 p-3 rounded-lg font-semibold">
        Login
        </button>
        </Link>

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