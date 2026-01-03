import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useLocation, useNavigate } from "react-router-dom"; 
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import {
  doc,
  getDoc,
  collection,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc
} from "firebase/firestore";
import { FaCheckCircle } from "react-icons/fa"; // Import the check circle icon

const ThankYou = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState(null);
  const [sending, setSending] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); // Hook to navigate to home
  const { pickupTime } = location.state || {};

  useEffect(() => {
    const fetchAndSaveOrder = async () => {
      onAuthStateChanged(auth, async (user) => {
        if (!user) return;

        const userRef = doc(db, "users", user.uid);
        const userDoc = await getDoc(userRef);
        const userInfo = userDoc.data();

        const cartItemsRef = collection(db, "carts", user.uid, "items");
        const cartSnapshot = await getDocs(cartItemsRef);
        const orders = cartSnapshot.docs.map(doc => doc.data());

        const total = orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const refNumber = `GNG-${Math.floor(100000 + Math.random() * 900000)}`;

        await updateDoc(userRef, { ref_number: refNumber });

        try {
          const orderId = `order-${Date.now()}`; // ✅ create a custom order ID
          await setDoc(doc(db, "orders", orderId), {
            user_id: user.uid,
            email: userInfo.email,
            ref_number: refNumber,
            total,
            created_at: new Date(),
            items: orders,
            pickup_time: pickupTime || new Date().toLocaleTimeString(), 
          });
        } catch (error) {
          console.error("Error adding order:", error);
          alert("Error placing order: " + error.message);
        }

        for (const docSnap of cartSnapshot.docs) {
          await deleteDoc(docSnap.ref);
        }

        const orderSummaryHtml = `
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f0f0f0;">
              <th style="padding: 8px; border: 1px solid #ccc;">Item</th>
              <th style="padding: 8px; border: 1px solid #ccc;">Quantity</th>
              <th style="padding: 8px; border: 1px solid #ccc;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${orders
              .map(
                (item) => `  
              <tr>
                <td style="padding: 8px; border: 1px solid #ccc;">${item.name}</td>
                <td style="padding: 8px; border: 1px solid #ccc;">${item.quantity}</td>
                <td style="padding: 8px; border: 1px solid #ccc;">₹${(item.price * item.quantity).toFixed(2)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
      
        setFormData({
          user_name: userInfo.name,
          user_phone: userInfo.phone,
          email: userInfo.email,
          ref_number: refNumber,
          pickup_time: pickupTime || new Date().toLocaleTimeString(), 
          orders,
          total: total.toFixed(2),
          order_summary: orderSummaryHtml,
        });
      });
    };

    fetchAndSaveOrder();
  },[pickupTime]);

  const handleSendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm("service_m923ztj", "template_dx5pd9j", formRef.current, "sosk7HyvFFD3M3w3c")
      .then(() => {
        alert("📧 Email sent!");
        
        // Log out the user after sending the email
        signOut(auth)
          .then(() => {
            // Redirect to home page
            navigate("/");
          })
          .catch((error) => {
            console.error("Error signing out:", error);
            alert("Error logging out. Please try again.");
          });
      })
      .catch(() => alert("❌ Failed to send email."))
      .finally(() => setSending(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <motion.div className="bg-white p-20 rounded-lg shadow-lg text-center max-w-sm w-full">
        <h1 className="text-4xl font-bold text-green-600">Thank You!</h1>
        <p className="text-gray-700 mt-2">Order placed successfully!</p>

        {/* Added check icon above the button */}
        <div className="flex justify-center mt-4">
          <FaCheckCircle className="text-green-600 text-8xl border-4 border-green-600 rounded-full p-2" />
        </div>

        {formData ? (
          <form ref={formRef} onSubmit={handleSendEmail} className="mt-6">
            {Object.entries(formData).map(([key, val]) => (
              <input key={key} type="hidden" name={key} value={val} />
            ))}
            <button
              type="submit"
              disabled={sending}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-full mt-4"
            >
              {sending ? "Sending..." : "Send e-Bill"}
            </button>
          </form>
        ) : (
          <p className="mt-6 text-gray-500">Loading order info...</p>
        )}
      </motion.div>
    </div>
  );
};

export default ThankYou;
