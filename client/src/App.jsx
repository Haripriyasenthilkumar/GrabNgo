import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";

import { AuthProvider } from "./context/AuthContext";// ✅ Import AuthProvider
import Header from "./Components/header";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Foodcategories from "./Pages/Foodcategories";
import Breakfast from "./Pages/Breakfast";
import Rice from "./Pages/Rice";
import Fastfood from "./Pages/Fastfood";
import Cooldrinks from "./Pages/Cooldrinks";
import Hotdrinks from "./Pages/Hotdrinks";
import Snacks from "./Pages/Snacks";
import Payment from "./Pages/Payment";
import CanteenGallery from "./Pages/CanteenGallery";
import Canteen2 from "./Pages/Canteen2";
import Adminlogin from "./Pages/Adminlogin";
import AdminDashboard from "./Pages/AdminDashboard";
import InventoryManagement from "./Pages/InventoryManagement";
import OrdersManagement from "./Pages/OrdersManagement";
import Viewcart from "./Pages/Viewcart";

import "aos/dist/aos.css";
import { useEffect } from "react";
import ThankYou from "./Pages/Thankyou.jsx";
import Orderstable from "./Pages/Orderstable.jsx";
import DeliveredOrders from "./Pages/DeliveredOrders.jsx";


const Layout = ({ children }) => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="flex flex-col min-h-screen">
      {isHomePage ? <Header /> : <Navbar />}
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
};

const App = () => {
  const location = useLocation();
  const isAdminPage =
  location.pathname.startsWith("/admin") ||
  location.pathname === "/inventorymanagement" ||
  location.pathname === "/ordermanagement" ||
  location.pathname === "/orderstable" ||
  location.pathname === "/deliveredorders";

  return (
    <AuthProvider> {/*  Wrap entire app inside AuthProvider */}
      <CartProvider>
        {isAdminPage ? (
          <Routes>
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/inventorymanagement" element={<InventoryManagement />} />
            <Route path="/ordermanagement" element={<OrdersManagement />} />
            <Route path="/orderstable" element={<Orderstable/>}/>
            <Route path="/deliveredorders" element={<DeliveredOrders />} />
          </Routes>
        ) : (
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/foodcategories" element={<Foodcategories />} />
              <Route path="/canteengallery" element={<CanteenGallery />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/breakfast" element={<Breakfast />} />
              <Route path="/rice" element={<Rice />} />
              <Route path="/fastfood" element={<Fastfood />} />
              <Route path="/hotdrinks" element={<Hotdrinks />} />
              <Route path="/cooldrinks" element={<Cooldrinks />} />
              <Route path="/snacks" element={<Snacks />} />
              <Route path="/canteen2" element={<Canteen2 />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/viewcart" element={<Viewcart />} />
              <Route path="/adminlogin" element={<Adminlogin />} />
              <Route path="/thankyou" element={<ThankYou />} />
             
            </Routes>
            

          </Layout>
          
        )}
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
