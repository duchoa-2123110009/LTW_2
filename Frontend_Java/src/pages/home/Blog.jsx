import React from "react";

export default function Newsletter() {
  return (
    <section className="py-5" style={{ padding: 'var(--section-gap) 0' }}>
      <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
        <div className="newsletter-section position-relative overflow-hidden">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 text-center text-lg-start">
              <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: 48, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: 'var(--edu-on-primary)' }}>
                Đừng bỏ lỡ workshop tiếp theo
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, color: 'var(--edu-on-primary-container)', marginTop: 16 }}>
                Đăng ký nhận bản tin để cập nhật những workshop mới nhất, ưu đãi Early Bird và kiến thức chuyên môn hàng tuần.
              </p>
            </div>
            <div className="col-lg-6">
              <div>
                <form className="newsletter-input">
                  <input type="email" placeholder="Địa chỉ email của bạn" />
                  <button
                    type="submit"
                    className="edupro-btn-secondary"
                    style={{ padding: '16px 32px', fontSize: 14, letterSpacing: '0.05em', borderRadius: 12 }}
                  >
                    Đăng Ký Ngay
                  </button>
                </form>
                <p className="mt-3" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textAlign: 'center', textAlignLast: 'left' }}>
                  Bằng việc đăng ký, bạn đồng ý với Chính sách bảo mật của chúng tôi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
