import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6">

      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        MockMate AI
      </h1>

      <div className="flex gap-4">

        <Link href="/login">
          <button className="px-5 py-2 rounded-lg border border-gray-700 hover:border-purple-500">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700">
            Register
          </button>
        </Link>

      </div>

    </nav>
  );
}