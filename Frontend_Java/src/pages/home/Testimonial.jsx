import React from "react";

export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      name: "Nguyễn Minh Anh",
      role: "Senior Designer at TechCorp",
      comment:
        "Workshop UX Research tại EduPro thực sự đã thay đổi tư duy làm nghề của tôi. Những kiến thức thực chiến mà tôi có thể áp dụng ngay vào dự án thực tế tại công ty.",
    },
    {
      id: 2,
      name: "Trần Hoàng Nam",
      role: "Head of Product at FinLab",
      comment:
        "Mentor cực kỳ nhiệt tình và sát sao. Không chỉ là một buổi học, đây là nơi tôi tìm thấy những người đồng đội và cơ hội hợp tác mới.",
    },
    {
      id: 3,
      name: "Lê Quang Huy",
      role: "Marketing Specialist",
      comment:
        "Chứng chỉ từ DH đã giúp tôi tự tin hơn rất nhiều khi ứng tuyển vào các tập đoàn đa quốc gia. Chất lượng đào tạo vượt mong đợi!",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: 'var(--edu-surface-container)', padding: 'var(--section-gap) 0' }}>
      <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
        <div className="d-flex align-items-center gap-4 mb-5">
          <div style={{ flex: 1, height: 1, backgroundColor: 'var(--edu-outline-variant)' }} />
          <h2 className="section-title-lg text-center mb-0" style={{ padding: '0 24px', flexShrink: 0 }}>Học Viên Nói Gì?</h2>
          <div style={{ flex: 1, height: 1, backgroundColor: 'var(--edu-outline-variant)' }} />
        </div>
        <div className="row g-4">
          {testimonials.map((t, index) => (
            <div key={t.id} className="col-lg-4">
              <div
                className="glass-card position-relative h-100 d-flex flex-column"
                style={index === 1 ? { borderColor: 'rgba(168, 57, 0, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', transform: 'translateY(-16px)' } : {}}
              >
                <span className="material-symbols-outlined position-absolute" style={{ top: 24, right: 32, fontSize: 36, color: 'var(--edu-secondary-fixed-dim)', opacity: 0.5 }}>
                  format_quote
                </span>
                <p className="flex-grow-1 mb-4" style={{ fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.6, fontStyle: 'italic', color: 'var(--edu-on-surface)' }}>
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="d-flex align-items-center gap-3 mt-auto">
                  <div style={{ width: 48, height: 48, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(168, 57, 0, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--edu-surface-container-high)' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--edu-on-surface-variant)' }}>person</span>
                  </div>
                  <div>
                    <p className="fw-bold mb-0" style={{ fontFamily: 'var(--font-headline)', color: 'var(--edu-on-surface)' }}>{t.name}</p>
                    <small style={{ color: 'var(--edu-on-surface-variant)' }}>{t.role}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
