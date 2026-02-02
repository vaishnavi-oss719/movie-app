import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";




export default function Signup() {
  const [name, setName] = useState("");
    const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
 const handleSignup = () => {
  if (!name || !email || !password || !confirmPassword) {
    alert("All fields required");
    return;
  }

  if (password !== confirmPassword) {
    alert("Password mismatch");
    return;
  }

  localStorage.setItem(
    "registeredUser",
    JSON.stringify({ name, email, password })
  );

  alert("Account created successfully 🎉");
  navigate("/login");
};



  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="flex w-[90%] max-w-5xl rounded-2xl overflow-hidden shadow-2xl">

        {/* LEFT IMAGE */}
        <div
          className="hidden md:flex w-1/2 bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
          }}
        >
          <div className="absolute inset-0 bg-black/60 p-8 text-white">
            <h1 className="text-3xl font-bold">MovieVerse 🎬</h1>
            <p className="mt-4 text-lg">
              Create your movie journey
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 bg-white p-8 flex flex-col justify-center">
          <h2 className="text-2xl text-black font-bold text-center mb-6">
            🍿 Create Account
          </h2>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300  text-black rounded px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="email"
            placeholder=" Enter your Email"
            value={email}
  onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 text-black rounded px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder=" Enter your Password"
            value={password}
  onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded text-black px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder=" Enter Re-enter Password"
             value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-gray-300  text-black rounded px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button onClick={handleSignup} className="w-full bg-green-600 text-black py-3 rounded font-semibold hover:bg-green-700 transition">
            Create Account →
          </button>

          <p className="text-center mt-4 text-sm text-black">
            Already have an account?{" "}
            <button onClick={() => navigate("/login")}
  className="text-green-600 cursor-pointer justify-center">
              Login
            </button>
          </p>
        </div>
      </div>
      
    </div>
    
  );
}
