import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { FaCheckSquare, FaRegSquare } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Orderstable = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const allOrders = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Exclude admin orders and already delivered ones
        const filteredOrders = allOrders.filter(
          (order) => order.email !== "admin@gmail.com" && !order.verified
        );

        // Sort orders by pickup time in ascending order
        const sortedOrders = filteredOrders.sort((a, b) => {
          const timeA = a.pickup_time ? new Date(`1970-01-01T${a.pickup_time}Z`) : new Date();
          const timeB = b.pickup_time ? new Date(`1970-01-01T${b.pickup_time}Z`) : new Date();
          return timeA - timeB;
        });

        setOrders(sortedOrders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Toggle selection
  const toggleSelectOrder = (orderId) => {
    setSelectedOrders((prevSelected) =>
      prevSelected.includes(orderId)
        ? prevSelected.filter((id) => id !== orderId)
        : [...prevSelected, orderId]
    );
  };

  // Move selected orders to delivered
  const handleMoveToDelivered = async () => {
    try {
      await Promise.all(
        selectedOrders.map(async (orderId) => {
          const orderRef = doc(db, "orders", orderId);
          await updateDoc(orderRef, { verified: true });
        })
      );

      setOrders((prevOrders) =>
        prevOrders.filter((order) => !selectedOrders.includes(order.id))
      );

      setSelectedOrders([]);
      navigate("/deliveredorders");
    } catch (err) {
      console.error("Error moving to delivered:", err);
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">📦 All Orders</h2>

        <div className="flex gap-2">
          <button
            onClick={handleMoveToDelivered}
            disabled={selectedOrders.length === 0}
            className={`px-4 py-2 rounded ${
              selectedOrders.length > 0
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
          >
            Move Selected to Delivered
          </button>

          <button
            onClick={() => navigate("/deliveredorders")}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            View Delivered Orders
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">S. No.</th>
                <th className="border p-2">Reference No.</th>
                <th className="border p-2">User Email</th>
                <th className="border p-2">Pickup Time</th> 
                <th className="border p-2">Items & Quantity</th>
                <th className="border p-2">Total</th>
                <th className="border p-2">Select</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order.id}>
                  <td className="border p-2 text-center">{index + 1}</td>
                  <td className="border p-2 text-center">{order.ref_number}</td>
                  <td className="border p-2 text-center">{order.email}</td>
                  <td className="border p-2 text-center">
                    {order.pickup_time ? order.pickup_time : "-"}
                  </td> {/* Display Pickup Time */}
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

                  <td className="border p-2 text-center">
                    {selectedOrders.includes(order.id) ? (
                      <FaCheckSquare
                        className="text-green-600 text-xl cursor-pointer"
                        onClick={() => toggleSelectOrder(order.id)}
                      />
                    ) : (
                      <FaRegSquare
                        className="text-gray-400 text-xl cursor-pointer hover:text-blue-500"
                        onClick={() => toggleSelectOrder(order.id)}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orderstable;
