import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../assets/css/edupro.css";

export default function MainLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1" style={{ paddingTop: 80 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
