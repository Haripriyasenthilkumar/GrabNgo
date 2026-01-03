import React, { createContext, useContext, useState, useEffect } from "react";
import { db } from "../firebase/firebase";
import { collection, doc, getDocs, setDoc, deleteDoc } from "firebase/firestore";
import { useAuth } from "./AuthContext";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (!currentUser) return setCart([]);

    const fetchCart = async () => {
      const itemsRef = collection(db, "carts", currentUser.uid, "items");
      const snapshot = await getDocs(itemsRef);
      const cartItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCart(cartItems);
    };

    fetchCart();
  }, [currentUser]);

  const saveCart = async (updatedCart) => {
    if (!currentUser) return;
    const itemsRef = collection(db, "carts", currentUser.uid, "items");

    // Clear old items
    const old = await getDocs(itemsRef);
    await Promise.all(old.docs.map(d => deleteDoc(d.ref)));

    // Save new items
    await Promise.all(
      updatedCart.map(item =>
        setDoc(doc(itemsRef, item.id), item)
      )
    );
  };

  const addToCart = async (item) => {
    if (!currentUser) return alert("Please log in to add items to your cart!");

    const existing = cart.find(i => i.id === item.id);
    const updatedCart = existing
      ? cart.map(i => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      : [...cart, { ...item, quantity: 1 }];

    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  const removeFromCart = async (id) => {
    if (!currentUser) return;
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
