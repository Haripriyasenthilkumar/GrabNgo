import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Clear any previous error
    setSuccess(false);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      await setDoc(doc(db, "users", userId), {
        name,
        phone,
        email,
      });

      setError(""); // Clear error after success
      setSuccess(true);

      setTimeout(() => {
        navigate("/canteengallery", { state: { email } });
      }, 2000);
    } catch (err) {
      console.error("Signup error:", err);

      // Map Firebase auth errors to messages
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered. Try logging in instead.");
      } else if (err.code === "auth/invalid-email") {
        setError("Invalid email format.");
      } else if (err.code === "auth/weak-password") {
        setError("Password should be at least 6 characters.");
      } else {
        setError("Signup failed. Please try again.");
      }

      setSuccess(false); // Just in case
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center mt-10 px-4 sm:px-6 lg:px-8">
      <div className="from-green-700 to-green-900 rounded-3xl shadow-2xl flex flex-col md:flex-row w-full max-w-4xl">
        {/* Left Section */}
        <div className="w-full md:w-1/2 bg-green-800 text-white p-12 rounded-t-3xl md:rounded-l-3xl flex flex-col justify-center items-center">
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="mb-8 text-center">Already have an account?</p>
          <button
            className="border-2 border-white rounded-full px-12 py-2 font-semibold hover:bg-white hover:text-green-800 transition"
            onClick={() => navigate("/login")}
          >
            SIGN IN
          </button>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 p-12 flex flex-col justify-center items-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Create Account</h2>

          {error && <p className="text-red-500 text-center mb-2">{error}</p>}
          {success && <p className="text-green-500 text-center mb-2">✅ Signup Successful! Redirecting...</p>}

          <form className="w-full flex flex-col items-center" onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-gray-100 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-gray-100 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-gray-100 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-gray-100 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-green-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full bg-green-900 text-white rounded-lg py-3 font-semibold hover:bg-green-700 transition"
              disabled={loading}
            >
              {loading ? "Creating account..." : "SIGN UP"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
