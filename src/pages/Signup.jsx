import { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Signup successful!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="flex justify-center items-center h-[80vh]">
        <div className="bg-gray-900 p-10 rounded-2xl w-96 border border-gray-800">
          <h2 className="text-2xl font-semibold mb-6">
            Create Account
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 bg-black border border-gray-700 rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 bg-black border border-gray-700 rounded-lg"
          />

          <button
            onClick={handleSignup}
            className="w-full bg-white text-black py-3 rounded-lg"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}