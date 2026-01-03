import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";

const DeliveredOrders = () => {
  const [deliveredOrders, setDeliveredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDeliveredOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const allOrders = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const filtered = allOrders.filter(
          (order) => order.verified === true && order.email !== "admin@gmail.com"
        );

        setDeliveredOrders(filtered);
      } catch (err) {
        console.error("Error fetching delivered orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveredOrders();
  }, []);  // Will only run once, on mount

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-green-700">✅ Delivered Orders</h2>
        <button
          onClick={() => navigate("/orderstable")}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          🔙 Back to Orders
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : deliveredOrders.length === 0 ? (
        <p>No delivered orders yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">S. No.</th>
                <th className="border p-2">Reference No.</th>
                <th className="border p-2">User Email</th>
                <th className="border p-2">Items & Quantity</th>
                <th className="border p-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {deliveredOrders.map((order, index) => (
                <tr key={order.id}>
                  <td className="border p-2 text-center">{index + 1}</td>
                  <td className="border p-2 text-center">{order.ref_number}</td>
                  <td className="border p-2 text-center">{order.email}</td>

                  <td className="border p-2">
                    {order.items?.length > 0 ? (
                      <ul className="list-disc list-inside">
                        {order.items.map((item, i) => (
                          <li key={i}>
                            {item.name} (x{item.units || item.quantity})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>-</p>
                    )}
                  </td>

                  <td className="border p-2 text-center">₹{order.total || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DeliveredOrders;
