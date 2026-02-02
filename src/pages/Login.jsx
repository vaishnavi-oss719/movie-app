import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("registeredUser"));

    if (!user) {
      setError("❌ Account not found. Please sign up");
      return;
    }

    if (email === user.email && password === user.password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      setError("❌ Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      
      {/* CARD */}
      <div className="w-full max-w-5xl h-[560px] rounded-xl overflow-hidden shadow-2xl flex">

        {/* IMAGE WITH ANIMATION */}
        <div className="hidden md:block w-1/2 relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9"
            alt="movie"
            className="absolute inset-0 w-full h-full object-cover scale-110 animate-slowZoom"
          />
          <div className="absolute inset-0 bg-black/70 flex flex-col justify-between p-8 text-white animate-fadeIn">
            <h1 className="text-4xl font-bold">
              MovieTime 🎬
            </h1>

            <p className="text-xl">
              Lights. Camera. Action.
            </p>

            <Link
              to="/signup"
              className="bg-white text-black px-4 py-2 rounded w-fit hover:scale-105 transition"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* LOGIN FORM */}
        <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 animate-slideIn">
          <form
           
            className="w-full max-w-sm"
          >
            <h2 className="text-3xl font-bold mb-6 text-center text-black">
              Login 🍿
            </h2>

 <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border p-2 rounded mb-3 focus:ring-2 focus:ring-green-500"
  required
/>




            <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border p-2 rounded mb-2 focus:ring-2 focus:ring-green-500"
  required
/>



            {error && (
              <p className="text-red-500 text-sm mb-3 animate-shake">
                {error}
              </p>
            )}

            <button onClick={handleLogin} className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded transition">
              Login →
            </button>

            <p className="text-sm text-center mt-4 text-black">
              New here?{" "}
              <Link to="/signup" className="text-green-600 font-medium">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* CUSTOM ANIMATIONS */}
      <style>
        {`
          @keyframes slowZoom {
            from { transform: scale(1); }
            to { transform: scale(1.15); }
          }
          .animate-slowZoom {
            animation: slowZoom 20s ease-in-out infinite alternate;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 1.5s ease-in;
          }

          @keyframes slideIn {
            from { transform: translateX(40px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          .animate-slideIn {
            animation: slideIn 0.8s ease-out;
          }

          @keyframes shake {
            0%,100% { transform: translateX(0); }
            25% { transform: translateX(-4px); }
            75% { transform: translateX(4px); }
          }
          .animate-shake {
            animation: shake 0.3s;
          }
        `}
      </style>
    </div>
  );
}
