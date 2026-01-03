import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { db } from "../firebase/firebase";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
} from "firebase/firestore";

const Snacks = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [cart, setCart] = useState({});

  const foodItems = [
    {
      id: "snack_1",
      name: "Mushroom Puffs",
      price: 25,
      description: "A crispy and flaky pastry filled with seasoned mushroom stuffing.",
      image: "./src/assets/mushroompuffs.jpg",
    },
    {
      id: "snack_2",
      name: "Paneer Puffs",
      price: 20,
      description: "A crispy and flaky pastry filled with seasoned paneer stuffing.",
      image: "./src/assets/pannerpuffs.jpg",
    },
    {
      id: "snack_3",
      name: "Samosa",
      price: 7,
      description: "Golden-fried pastry filled with a flavorful spiced potato mix.",
      image: "./src/assets/normalsamosa.jpg",
    },
    {
      id: "snack_4",
      name: "Choco Lava",
      price: 40,
      description: "Soft chocolate cake filled with molten, gooey chocolate lava.",
      image: "./src/assets/chocolava.jpg",
    },
    {
      id: "snack_5",
      name: "Boli",
      price: 10,
      description: "A soft sweet made with flour, lentils, and jaggery, hint of cardamom.",
      image: "./src/assets/boli.jpg",
    },
    {
      id: "snack_6",
      name: "Nabati Cheese Wafer",
      price: 10,
      description: "Crunchy wafers layered with rich cheese cream.",
      image: "./src/assets/nabati1.jpg",
    },
    {
      id: "snack_7",
      name: "Nabati Chocolate",
      price: 10,
      description: "Wafers with smooth chocolate cream filling.",
      image: "./src/assets/nabati2.jpg",
    },
    {
      id: "snack_8",
      name: "Nabati Pink Lava",
      price: 10,
      description: "Wafer with sweet strawberry filling.",
      image: "./src/assets/nabati3.jpg",
    },
    
    {
      id: "snack_9",
      name: "Strawberry Cheese Wafer",
      price: 10,
      description: "Wafer with sweet strawberry and creamy cheese blend.",
      image: "./src/assets/nabati4.jpg",
    },
    {
      id: "snack_10",
      name: "Bingo",
      price: 10,
      description: "Crunchy snack with a bold mix of spices.",
      image: "./src/assets/bingo.jpg",
    },
    {
      id: "snack_11",
      name: "Happy Happy Biscuit",
      price: 5,
      description: "Crunchy biscuit topped with rich chocolate.",
      image: "./src/assets/happy.jpg",
    },
    {
      id: "snack_12",
      name: "Aloo Samosa",
      price: 12,
      description: "Crispy pastry with a deliciously spiced potato filling.",
      image: "./src/assets/aloosamosa.jpg",
    },
  ];

  useEffect(() => {
    const fetchCart = async () => {
      if (!currentUser) return;
      const itemsRef = collection(db, "carts", currentUser.uid, "items");
      const querySnapshot = await getDocs(itemsRef);
      const cartData = {};
      querySnapshot.forEach((doc) => {
        cartData[doc.id] = doc.data().quantity;
      });
      setCart(cartData);
    };
    fetchCart();
  }, [currentUser]);

  const addToCart = async (item) => {
    if (!currentUser) {
      alert("Please log in to add items to the cart");
      navigate("/login");
      return;
    }

    const itemRef = doc(db, "carts", currentUser.uid, "items", item.id);
    const itemSnap = await getDoc(itemRef);

    if (itemSnap.exists()) {
      const updatedQuantity = itemSnap.data().quantity + 1;
      await updateDoc(itemRef, { quantity: updatedQuantity });
      setCart((prev) => ({ ...prev, [item.id]: updatedQuantity }));
    } else {
      await setDoc(itemRef, {
        name: item.name,
        price: item.price,
        quantity: 1,
      });
      setCart((prev) => ({ ...prev, [item.id]: 1 }));
    }
  };

  const removeFromCart = async (item) => {
    if (!currentUser) return;

    const itemRef = doc(db, "carts", currentUser.uid, "items", item.id);
    const itemSnap = await getDoc(itemRef);

    if (!itemSnap.exists()) return;

    const updatedQuantity = itemSnap.data().quantity - 1;
    if (updatedQuantity <= 0) {
      await updateDoc(itemRef, { quantity: 0 });
      setCart((prev) => {
        const newCart = { ...prev };
        delete newCart[item.id];
        return newCart;
      });
    } else {
      await updateDoc(itemRef, { quantity: updatedQuantity });
      setCart((prev) => ({ ...prev, [item.id]: updatedQuantity }));
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto my-10 bg-white shadow-md p-6 rounded-md">
        <h2 className="text-4xl md:text-5xl font-bold text-orange-600">GrabNgo</h2>
        <p className="text-gray-500 font-bold">Click! Order! Enjoy!</p>
      </div>

      {/* About Snacks */}
      <div className="max-w-7xl mx-auto bg-white shadow-md p-6 rounded-md mt-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Delicious Snacks</h3>
        <p className="text-gray-600 mt-2">
          Enjoy our delicious snacks — crispy, tasty, and sure to satisfy your cravings!
        </p>
      </div>

      {/* Snack Menu */}
      <div className="max-w-7xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foodItems.map((item) => (
          <div key={item.id} className="bg-white shadow-md rounded-md p-4 flex flex-col justify-between">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-70 object-cover rounded-md mb-4"
            />
            <div>
              <h4 className="text-xl font-semibold text-red-500">{item.name}</h4>
              <p className="text-gray-600 text-sm mb-2">{item.description}</p>
              <p className="text-green-600 font-bold text-lg mb-2">₹{item.price}</p>
            </div>
            {cart[item.id] ? (
              <div className="flex items-center justify-center space-x-4 mt-2">
                <button
                  onClick={() => removeFromCart(item)}
                  className="px-3 py-1 text-lg font-bold text-gray-700 border rounded-md"
                >
                  −
                </button>
                <span className="px-2">{cart[item.id]}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="px-3 py-1 text-lg font-bold text-green-700 border rounded-md"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => addToCart(item)}
                className="mt-2 bg-green-500 text-white w-full py-2 rounded-md hover:bg-green-600 transition"
              >
                ADD
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Sticky Cart Bar */}
      {Object.keys(cart).length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-green-600 text-white p-4 flex justify-between items-center">
          <p>{Object.values(cart).reduce((a, b) => a + b, 0)} item(s) added</p>
          <button
            onClick={() => navigate("/viewcart")}
            className="bg-green-800 px-4 py-2 rounded-md"
          >
            VIEW CART
          </button>
        </div>
      )}
    </div>
  );
};

export default Snacks;
