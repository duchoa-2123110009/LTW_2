import React from "react";
import { useNavigate } from "react-router-dom";

export default function Slider() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div
        className="container"
        style={{ maxWidth: 'var(--container-max)', padding: '0 var(--margin-mobile)' }}
      >
        <div className="row align-items-center" style={{ minHeight: 'inherit' }}>
          <div className="col-lg-6" style={{ padding: '80px 0' }}>
            <div className="d-inline-flex align-items-center gap-2 featured-badge mb-4">
              <span className="badge-dot" />
              NEW SESSIONS OPENED
            </div>
            <h1 className="hero-title mb-4">
              Nâng Tầm Kỹ Năng <br />
              <span className="highlight">Cùng Chuyên Gia</span>
            </h1>
            <p className="hero-subtitle mb-4" style={{ maxWidth: 576 }}>
              Tham gia cộng đồng học tập tinh hoa. EduPro kết nối bạn với những lãnh đạo ngành và chuyên gia hàng đầu thông qua các buổi workshop thực chiến và chuyên sâu.
            </p>
            <div className="d-flex flex-wrap gap-3 pt-2">
              <button onClick={() => navigate("/products")} className="edupro-btn-primary">
                Khám Phá Workshop
              </button>
              <button className="edupro-btn-outline">
                Xem Lịch Trình
              </button>
            </div>
          </div>
          <div className="col-lg-6 d-none d-lg-block">
            <div
              style={{
                width: '100%',
                aspectRatio: '1/1',
                borderRadius: '3rem',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                transform: 'rotate(3deg)',
                transition: 'transform 0.7s',
              }}
              className="hero-image-hover"
              onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(3deg)'}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, var(--edu-secondary-container) 0%, var(--edu-primary-container) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 120, color: 'rgba(255,255,255,0.3)' }}>
                  school
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
