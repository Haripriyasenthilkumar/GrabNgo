import React, { useState, useEffect } from "react";
import GrabNgo from "../assets/GrabNgo.jpg";
import InventoryManagement from "./InventoryManagement";
import OrdersManagement from "./OrdersManagement";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { db } from "../firebase/firebase"; // Ensure correct path
import { doc, getDoc } from "firebase/firestore";

const AdminDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("welcome");
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("✅ Logged in as:", user.uid);
        setCurrentUser(user);
        checkAdminRole(user.uid);
      } else {
        console.log("❌ No user is logged in");
        setCurrentUser(null);
        setIsAdmin(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Check if the logged-in user is an admin
  const checkAdminRole = async (uid) => {
    try {
      const userDocRef = doc(db, "users", uid); // Check the user's role in Firestore
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists() && userDoc.data().role === "admin") {
        setIsAdmin(true); // User is an admin
      } else {
        setIsAdmin(false); // User is not an admin
      }
    } catch (error) {
      console.error("Error checking admin role:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar with Admin Panel at the top */}
      <div className="w-1/4 bg-gray-800 text-white p-6 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>
        <img
          src={GrabNgo}
          alt="logo"
          className="w-24 h-24 mb-4 rounded-full border-4 border-white"
        />

        <ul className="w-full text-left text-center">
          {isAdmin ? (
            <>
              
              <li
                className={`p-3 cursor-pointer rounded ${
                  selectedTab === "orders" ? "bg-gray-700" : "hover:bg-gray-700"
                }`}
                onClick={() => setSelectedTab("orders")}
              >
                Orders Management
              </li>
            </>
          ) : (
            <li className="p-3 text-center text-gray-400">
              You are not an Admin
            </li>
          )}
        </ul>
      </div>

      {/* Right side content */}
      <div className="w-3/4 p-5 flex items-center justify-center">
        {isAdmin ? (
          selectedTab === "inventory" ? (
            <InventoryManagement />
          ) : selectedTab === "orders" ? (
            <OrdersManagement />
          ) : (
            <h1 className="text-3xl font-bold text-gray-700">
              Welcome to Admin Dashboard
            </h1>
          )
        ) : (
          <h1 className="text-3xl font-bold text-gray-700">
            You do not have access to the Admin Panel
          </h1>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
