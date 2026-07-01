import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../assets/css/edupro.css";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    const storedAvatar = localStorage.getItem("avatar");
    if (storedAvatar) setAvatar(storedAvatar);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("bookingCartId");
    localStorage.removeItem("avatar");
    setIsLoggedIn(false);
    toast.info("Bạn đã đăng xuất!", { icon: false });
    setTimeout(() => navigate("/account/login"), 800);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) {
      toast.warning("Vui lòng nhập tên workshop cần tìm!", { icon: false });
      return;
    }
    navigate(`/products?search=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <header className={`edupro-header${scrolled ? ' scrolled' : ''}`}>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar
        closeOnClick
        pauseOnHover
        theme="colored"
        icon={false}
      />
      <div className="container" style={{ maxWidth: 'var(--container-max)', padding: '0 var(--margin-mobile)' }}>
        <Link to="/" className="edupro-logo" style={{ textDecoration: 'none' }}>
          DH Workshops
        </Link>
        <div className="d-none d-md-flex gap-4 align-items-center">
          <Link to="/" className={`edupro-nav-link${location.pathname === '/' ? ' active' : ''}`}>
            Workshops
          </Link>
          <Link to="/products" className={`edupro-nav-link${location.pathname === '/products' ? ' active' : ''}`}>
            Speakers
          </Link>
          <Link to="/products" className="edupro-nav-link">
            Schedule
          </Link>
          <Link to="/faq" className="edupro-nav-link">
            About
          </Link>
        </div>
        <div className="d-flex align-items-center gap-3">
          <form onSubmit={handleSearch} className="d-none d-lg-flex position-relative">
            <span className="material-symbols-outlined position-absolute" style={{ left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--edu-on-surface-variant)', fontSize: 20 }}>
              search
            </span>
            <input
              type="text"
              placeholder="Tìm kiếm workshop..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: '8px 16px 8px 40px',
                backgroundColor: 'var(--edu-surface-container-low)',
                border: 'none',
                borderRadius: 9999,
                fontSize: 14,
                width: 256,
                outline: 'none',
              }}
            />
          </form>
          {isLoggedIn ? (
            <div className="d-flex align-items-center gap-2">
              {avatar ? (
                <img
                  src={avatar}
                  alt="Avatar"
                  style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '1px solid #ccc', cursor: 'pointer' }}
                  onClick={() => navigate("/profile")}
                />
              ) : (
                <span className="material-symbols-outlined" style={{ cursor: 'pointer', color: 'var(--edu-on-surface)' }} onClick={() => navigate("/profile")}>
                  account_circle
                </span>
              )}
              <button onClick={handleLogout} className="edupro-btn-secondary" style={{ padding: '6px 16px', fontSize: 12 }}>
                Đăng xuất
              </button>
            </div>
          ) : (
            <button onClick={() => navigate("/account/login")} className="edupro-btn-secondary">
              Register
            </button>
          )}
          <button className="d-md-none btn p-2" style={{ color: 'var(--edu-on-surface)' }}>
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
