import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./layouts/Home";
import Products from "./pages/products/Products";
import WorkshopDetail from "./pages/products/WorkshopDetail";
import BookingCart from "./pages/cart/BookingCart";
import Checkout from "./pages/cart/Checkout";
import CheckoutSuccess from "./pages/cart/CheckoutSuccess";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Profile from "./pages/user/Profile";

function App() {
  return (
    <MainLayout>
      <Routes>
        {/* Các trang không cần login */}
        <Route path="/account/login" element={<Login />} />
        <Route path="/account/register" element={<Register />} />

        {/* Các trang bắt buộc có token sẽ được bọc bởi PrivateRoute */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/workshop/:id" element={<WorkshopDetail />} />
          <Route path="/booking-cart" element={<BookingCart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout-success" element={<CheckoutSuccess />} />
          <Route path="/profile" element={<Profile />} />

        </Route>
      </Routes>
    </MainLayout>
  );
}

export default App;
