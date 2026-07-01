import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer-edupro">
      <div className="container py-5" style={{ maxWidth: 'var(--container-max)', padding: 'var(--section-gap) var(--margin-mobile)' }}>
        <div className="row g-5">
          <div className="col-md-5">
            <h3 className="fw-bold mb-3" style={{ fontFamily: 'var(--font-headline)', fontSize: 24, letterSpacing: '-0.02em' }}>
              DH Workshops
            </h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--edu-on-surface-variant)' }}>
              Nền tảng đào tạo kỹ năng thực chiến hàng đầu cho thế hệ chuyên gia mới. Chúng tôi đồng hành cùng bạn trên con đường phát triển sự nghiệp bền vững.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined">face_nod</span>
              </a>
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined">alternate_email</span>
              </a>
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined">smart_display</span>
              </a>
            </div>
          </div>
          <div className="col-md-7">
            <div className="row g-4">
              <div className="col-6 col-md-4">
                <h4 className="mb-3" style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Khám Phá</h4>
                <ul className="list-unstyled" style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--edu-on-surface-variant)' }}>
                  <li className="mb-2"><Link to="/products" className="text-decoration-none" style={{ color: 'inherit' }}>Tất cả Workshops</Link></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Chuyên Gia</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Doanh Nghiệp</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Blog Kiến Thức</a></li>
                </ul>
              </div>
              <div className="col-6 col-md-4">
                <h4 className="mb-3" style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Hỗ Trợ</h4>
                <ul className="list-unstyled" style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--edu-on-surface-variant)' }}>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>FAQ</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Chính Sách Hoàn Tiền</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Liên Hệ</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Quy Định Học Viên</a></li>
                </ul>
              </div>
              <div className="col-6 col-md-4">
                <h4 className="mb-3" style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Pháp Lý</h4>
                <ul className="list-unstyled" style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--edu-on-surface-variant)' }}>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Privacy Policy</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Terms of Service</a></li>
                  <li className="mb-2"><a href="#" className="text-decoration-none" style={{ color: 'inherit' }}>Cookies Policy</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-top text-center py-3" style={{ borderColor: 'rgba(197, 198, 205, 0.3)', fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)' }}>
        <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
          &copy; 2024 DH Workshops. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
