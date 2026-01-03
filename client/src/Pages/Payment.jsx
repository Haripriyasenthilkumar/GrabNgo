import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const [pickupTime, setPickupTime] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, totalPrice } = location.state || {};

  const Checkout = async () => {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Failed to load Razorpay SDK. Please try again.");
      return;
    }

    const options = {
      key: "rzp_test_l5FnaM4UxqWxA6",
      amount: totalPrice * 100,
      currency: "INR",
      name: "GrabNgo",
      description: "Test Transaction",
      image: "GrabNgo.jpg",
      handler: function (response) {
        navigate("/Thankyou", {
          replace: true,
          state: {
            cartItems,
            totalPrice,
            pickupTime,
            razorpayPaymentId: response.razorpay_payment_id,
          },
        });
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#34D399",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  function generateTimeSlots(start, end, intervalMinutes) {
    const slots = [];
    let [startHour, startMin] = start.split(":").map(Number);
    let [endHour, endMin] = end.split(":").map(Number);

    let current = new Date();
    current.setHours(startHour, startMin, 0, 0);

    const endTime = new Date();
    endTime.setHours(endHour, endMin, 0, 0);

    while (current <= endTime) {
      const hours = current.getHours().toString().padStart(2, "0");
      const minutes = current.getMinutes().toString().padStart(2, "0");
      slots.push(`${hours}:${minutes}`);
      current.setMinutes(current.getMinutes() + intervalMinutes);
    }

    return slots;
  }

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto my-15 bg-white shadow-lg rounded-lg p-4 md:p-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Secure Checkout</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-4 md:p-6 rounded-lg shadow-sm border">
            <div className="text-center mb-4">
              <h1 className="text-2xl md:text-3xl font-bold text-orange-600">GrabNgo</h1>
              <p className="text-gray-500 text-sm md:text-base">Your favorite food, ready for pickup!</p>
            </div>

            {cartItems && cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-3 mt-3">
                  <div>
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-gray-500 text-sm">{item.quantity} item(s)</p>
                  </div>
                  <p className="font-bold text-green-600 mt-2 md:mt-0">₹{item.price * item.quantity}</p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-600">Your cart is empty.</p>
            )}

            <div className="mt-4 flex flex-col md:flex-row justify-between">
              <p className="text-gray-600">Pickup Time:</p>
              <p className="text-black font-semibold">{pickupTime || "Not Selected"}</p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Bill Details</h3>
              <div className="flex justify-between text-gray-600 text-sm">
                <p>Item Total</p> <p>₹{totalPrice}</p>
              </div>
              <div className="flex justify-between text-black font-bold text-base mt-3">
                <p>TO PAY</p> <p>₹{totalPrice}</p>
              </div>
            </div>

            <button
              onClick={Checkout}
              disabled={!pickupTime}
              className={`mt-6 w-full py-2 rounded-md transition text-sm md:text-base ${
                pickupTime
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              Proceed to Payment
            </button>
          </div>

          <div className="bg-gray-50 p-4 md:p-6 rounded-lg shadow-sm">
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-3">Select Pickup Time</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-72 overflow-y-auto">
              {generateTimeSlots("08:00", "17:15", 15).map((time) => (
                <button
                  key={time}
                  onClick={() => setPickupTime(time)}
                  className={`py-2 px-3 rounded-md border text-xs md:text-sm font-medium transition ${
                    pickupTime === time
                      ? "bg-orange-500 text-white border-orange-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
