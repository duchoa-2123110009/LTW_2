import React from "react";

export default function WhyChooseUs() {
  return (
    <section className="py-5" style={{ padding: 'var(--section-gap) 0' }}>
      <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 576 }}>
          <h2 className="section-title-lg mb-3">Tại Sao Nên Chọn DH?</h2>
          <p className="text-muted" style={{ fontFamily: 'var(--font-body)', fontSize: 16 }}>
            Chúng tôi không chỉ dạy lý thuyết, chúng tôi xây dựng sự nghiệp của bạn thông qua kiến thức thực chiến và mạng lưới chuyên gia.
          </p>
        </div>
        <div className="bento-grid">
          <div className="bento-card colspan-2" style={{ backgroundColor: 'var(--edu-primary-container)', color: 'var(--edu-on-primary)' }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="material-symbols-outlined mb-3" style={{ fontSize: 36, color: 'var(--edu-secondary-fixed-dim)', fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <h3>Chứng chỉ quốc tế</h3>
              <p style={{ color: 'var(--edu-on-primary-container)', maxWidth: 448 }}>
                Được công nhận bởi các đối tác đào tạo hàng đầu thế giới, minh chứng cho năng lực thực tế của bạn.
              </p>
            </div>
            <span className="material-symbols-outlined position-absolute" style={{ right: -40, bottom: -40, fontSize: 160, opacity: 0.2 }}>
              workspace_premium
            </span>
          </div>
          <div className="bento-card align-items-center text-center" style={{ backgroundColor: 'var(--edu-surface-container-high)', transition: 'background-color 0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--edu-secondary-fixed)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--edu-surface-container-high)'}
          >
            <span className="material-symbols-outlined mb-3" style={{ fontSize: 48, color: 'var(--edu-secondary)', fontVariationSettings: "'FILL' 1" }}>
              groups
            </span>
            <h3>Mạng lưới 10k+</h3>
            <p className="text-muted">Kết nối với cộng đồng học viên và cựu học viên toàn cầu.</p>
          </div>
          <div className="bento-card align-items-start" style={{ backgroundColor: 'var(--edu-secondary-fixed-dim)', color: 'var(--edu-on-secondary-fixed)' }}>
            <span className="material-symbols-outlined mb-auto" style={{ fontSize: 36, fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
            <div className="mt-auto">
              <h3>Top 1% Mentors</h3>
              <p style={{ opacity: 0.8, color: 'var(--edu-on-secondary-fixed-variant)' }}>Học trực tiếp từ những CEO, CTO và Founder hàng đầu thị trường.</p>
            </div>
          </div>
          <div className="bento-card colspan-2" style={{ backgroundColor: 'var(--edu-surface)', border: '1px solid var(--edu-outline-variant)' }}>
            <div className="row align-items-center w-100 h-100">
              <div className="col-lg-7">
                <h3>Học mọi lúc, mọi nơi</h3>
                <p className="text-muted">Nền tảng kết hợp Workshop offline và tài liệu số hóa trọn đời cho mọi học viên.</p>
                <div className="d-flex gap-2">
                  <span className="badge" style={{ backgroundColor: 'var(--edu-surface-container-low)', color: 'var(--edu-on-surface)', padding: '6px 12px', fontWeight: 700, fontSize: 12 }}>Hybrid Learning</span>
                  <span className="badge" style={{ backgroundColor: 'var(--edu-surface-container-low)', color: 'var(--edu-on-surface)', padding: '6px 12px', fontWeight: 700, fontSize: 12 }}>Lifetime Access</span>
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div style={{ width: 180, height: 180, backgroundColor: 'var(--edu-surface-container-highest)', borderRadius: '1rem', transform: 'rotate(6deg)', marginLeft: 'auto', transition: 'transform 0.3s' }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(6deg)'}
                >
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 80, color: 'var(--edu-outline)' }}>
                      important_devices
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
