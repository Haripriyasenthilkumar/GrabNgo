import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "..//firebase/firebase"; // relative path
import { signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔹 Define handleLogin function
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess(true);

      // Delay navigation to show success message
      setTimeout(() => {
        navigate("/canteengallery", { state: { email } });
      }, 2000);
    } catch (error) {
      console.error("Login error:", error.code, error.message);
    
      if (error.code === "auth/invalid-credential") {
        setError("Invalid email or password. Please try again.");
      } else if (error.code === "auth/user-not-found") {
        setError("No user found with this email.");
      } else if (error.code === "auth/wrong-password") {
        setError("Incorrect password.");
      } else {
        setError(error.message);
      }
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center mt-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden">
        {/* Sign In Section */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">Sign In</h2>

          {error && <p className="text-red-500 text-center mb-2">{error}</p>}
          {success && (
            <p className="text-green-500 text-center mb-2">
              ✅ Login Successful! Redirecting...
            </p>
          )}

          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p className="text-sm text-right text-indigo-500 hover:underline cursor-pointer">
              
            </p>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-600 to-green-900 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition"
            >
              {loading ? "Loading..." : "SIGN IN"}
            </button>
          </form>
        </div>

        {/* Sign Up Section */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-green-900 to-green-700 text-white p-8 rounded-l-3xl flex flex-col justify-center items-center">
          <h2 className="text-3xl font-bold mb-4">Hello, Friend!</h2>
          <p className="text-center mb-8">
            Register with your personal details to use all of the site's features
          </p>
          <button
            className="border border-white py-3 px-8 rounded-lg hover:bg-white hover:text-indigo-600 transition"
            onClick={() => navigate("/signup")}
          >
            SIGN UP
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
