import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    if (email === "admin@gmail.com" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      setError("Incorrect credentials");
    }
  };

  return (
    <div className="bg-gray-900 p-10 rounded-2xl w-96 border border-gray-800 shadow-xl">
      <h2 className="text-2xl font-semibold mb-6 text-white">
        Sign in to BookNow
      </h2>

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-3 mb-4 bg-black text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-3 mb-6 bg-black text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {error && (
        <p className="text-red-400 text-sm mb-4">{error}</p>
      )}

      <button
        onClick={handleLogin}
        className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Sign In
      </button>

      <p className="text-gray-400 text-sm mt-6 text-center">
        Not a member?{" "}
        <Link to="/signup" className="text-blue-400 hover:underline">
          Sign up now
        </Link>
      </p>
    </div>
  );
}