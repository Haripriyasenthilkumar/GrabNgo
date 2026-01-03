import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext"; // 🔥 Import AuthProvider
import { CartProvider } from "./context/CartContext.jsx";





// Wrap App with AuthProvider, CartProvider, and BrowserRouter
ReactDOM.createRoot(document.getElementById("root")).render(
  

<BrowserRouter>
  <AuthProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </AuthProvider>
</BrowserRouter>

);
