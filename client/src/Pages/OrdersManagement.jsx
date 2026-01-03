// src/components/pages/OrdersManagement.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const OrdersManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col items-center p-10">
      {/* Navigation Buttons */}
      <div className="flex justify-center gap-6 mb-10">
        <button
          onClick={() => navigate("/orderstable")}
          className="bg-green-600 text-white px-8 py-4 text-lg rounded-xl shadow-md hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
        >
          View Orders
        </button>
        <button
          onClick={() => navigate("/deliveredorders")}
          className="bg-green-600 text-white px-8 py-4 text-lg rounded-xl shadow-md hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
        >
          View Delivered
        </button>
      </div>

      <div className="text-center text-xl text-gray-700">
        Select a tab above to manage orders.
      </div>
    </div>
  );
};

export default OrdersManagement;
