import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function FeaturedWorkshops() {
  const [featuredWorkshops, setFeaturedWorkshops] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        const res = await axiosClient.get("/api/public/workshops?pageSize=50");
        const data = res.data?.content || [];
        const topDiscount = [...data]
          .filter((w) => w.discount > 0)
          .sort((a, b) => b.discount - a.discount)
          .slice(0, 4);
        setFeaturedWorkshops(topDiscount);
      } catch (error) {
        console.error("Lỗi tải workshop:", error);
      }
    };
    fetchWorkshops();
  }, []);

  const getCategory = (w) => {
    if (w.discount >= 50) return { label: 'Best Seller', color: 'var(--edu-secondary-fixed)', textColor: 'var(--edu-on-secondary-fixed)' };
    if (w.discount >= 30) return { label: 'Design', color: 'var(--edu-secondary-fixed)', textColor: 'var(--edu-on-secondary-fixed)' };
    if (w.discount >= 15) return { label: 'Tech', color: 'var(--edu-secondary-fixed)', textColor: 'var(--edu-on-secondary-fixed)' };
    return { label: 'Business', color: 'var(--edu-secondary-fixed)', textColor: 'var(--edu-on-secondary-fixed)' };
  };

  return (
    <section className="py-5" style={{ backgroundColor: 'var(--edu-surface-container-lowest)', padding: 'var(--section-gap) 0' }} id="workshops">
      <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-5 gap-3">
          <div>
            <p className="section-label mb-2">Featured Programs</p>
            <h2 className="section-title-lg">Workshop Nổi Bật</h2>
          </div>
          <a href="/products" className="d-flex align-items-center gap-2 text-decoration-none" style={{ color: 'var(--edu-secondary)', fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>
            Xem tất cả workshops <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
          </a>
        </div>
        <div className="row g-4">
          {featuredWorkshops.map((w) => {
            const cat = getCategory(w);
            const imageUrl = w.image
              ? `http://localhost:8080/api/public/workshops/image/${w.image}`
              : null;
            const fillPercent = Math.min(Math.round((w.discount || 0) * 2), 100);

            return (
              <div key={w.workshopId} className="col-md-6 col-lg-3">
                <div className="workshop-card-new h-100 d-flex flex-column">
                  <div className="position-relative overflow-hidden" style={{ height: 192 }}>
                    {imageUrl ? (
                      <img src={imageUrl} alt={w.workshopName} className="card-img w-100 h-100" style={{ objectFit: 'cover' }} />
                    ) : (
                      <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(135deg, var(--edu-secondary-container), var(--edu-primary-container))' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: 48, color: 'rgba(255,255,255,0.3)' }}>school</span>
                      </div>
                    )}
                    <span className="position-absolute" style={{ top: 16, left: 16, padding: '4px 12px', borderRadius: 6, backgroundColor: cat.color, color: cat.textColor, fontSize: 12, fontWeight: 700, textTransform: 'uppercase' }}>
                      {cat.label}
                    </span>
                  </div>
                  <div className="p-4 d-flex flex-column gap-3 flex-grow-1">
                    <div className="d-flex align-items-center gap-2" style={{ color: 'var(--edu-on-surface-variant)', fontSize: 12, fontFamily: 'var(--font-headline)', fontWeight: 500 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 14 }}>calendar_today</span>
                      15/12/2024
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, color: 'var(--edu-on-surface)', margin: 0 }}>
                      {w.workshopName}
                    </h3>
                    <div>
                      <div className="d-flex justify-content-between mb-1" style={{ fontSize: 12, fontFamily: 'var(--font-headline)', fontWeight: 700, color: 'var(--edu-on-surface-variant)' }}>
                        <span>Đã đăng ký: {fillPercent}%</span>
                        <span>{Math.max(0, 40 - Math.floor(fillPercent / 5))} chỗ còn lại</span>
                      </div>
                      <div style={{ height: 6, width: '100%', backgroundColor: 'var(--edu-surface-container-high)', borderRadius: 9999, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${fillPercent}%`, backgroundColor: 'var(--edu-secondary-container)', borderRadius: 9999 }} />
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/workshop/${w.workshopId}`)}
                      className="btn w-100 mt-auto"
                      style={{
                        padding: '12px',
                        borderRadius: 8,
                        border: '2px solid var(--edu-secondary)',
                        color: 'var(--edu-secondary)',
                        fontFamily: 'var(--font-headline)',
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--edu-secondary)'; e.currentTarget.style.color = 'white'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--edu-secondary)'; }}
                    >
                      Đăng Ký Ngay
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
