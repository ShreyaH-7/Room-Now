import Navbar from "../components/Navbar";
import LoginCard from "../components/LoginCard";

export default function Login() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="flex justify-center items-center h-[80vh]">
        <LoginCard />
      </div>
    </div>
  );
}