import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../assets/css/edupro.css";

const learningOutcomes = [
  { icon: "architecture", title: "Systemic Design", desc: "Master the art of building scalable design systems that maintain consistency across platforms." },
  { icon: "psychology", title: "User Psychology", desc: "Understand behavioral patterns and cognitive biases to create interfaces that feel natural." },
  { icon: "bolt", title: "Rapid Prototyping", desc: "Learn high-fidelity prototyping techniques to communicate complex interactions effectively." },
  { icon: "science", title: "Usability Testing", desc: "Frameworks for gathering actionable feedback and iterating based on real user data." },
];

const agendaItems = [
  { time: "09:00 — 10:30", title: "Introduction & Design Foundations", desc: "Setting the stage for the workshop and aligning on core UI/UX principles." },
  { time: "10:45 — 12:30", title: "Advanced Wireframing & Information Architecture", desc: "Deep dive into structuring content and navigating user flows for optimal UX." },
  { time: "01:30 — 03:00", title: "Visual Design Systems & Prototyping", desc: "Translating wireframes into high-fidelity designs using professional design systems." },
];

const relatedWorkshops = [
  {
    id: 1,
    title: "Intro to Design Systems",
    category: "Fundamentals",
    price: "$199",
    date: "Nov 12",
    seats: "15 Seats",
    bg: "linear-gradient(135deg, #0d1c32, #1a2f4e)",
  },
  {
    id: 2,
    title: "Web Animations with GSAP",
    category: "Advanced",
    price: "$249",
    date: "Dec 05",
    seats: "10 Seats",
    bg: "linear-gradient(135deg, #1a2f4e, #2a1a3e)",
  },
  {
    id: 3,
    title: "Product Strategy for Designers",
    category: "Strategy",
    price: "$275",
    date: "Dec 18",
    seats: "20 Seats",
    bg: "linear-gradient(135deg, #2a1a3e, #0d1c32)",
  },
];

export default function WorkshopDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workshop, setWorkshop] = useState(null);
  const [workshopType, setWorkshopType] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosClient.get(`/api/public/workshops/${id}`);
        setWorkshop(res.data);

        if (res.data?.workshopTypeId) {
          const catRes = await axiosClient.get(`/api/public/workshop-types/${res.data.workshopTypeId}`);
          setWorkshopType(catRes.data);
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error("Lỗi tải chi tiết workshop:", error);
      }
    };
    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const email = localStorage.getItem("email");
      const bookingCartId = localStorage.getItem("bookingCartId");

      if (!token || !email || !bookingCartId) {
        toast.warn("Vui lòng đăng nhập để đặt lịch workshop.", { icon: false });
        return;
      }

      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setLoading(true);

      await axiosClient.post(`/api/public/booking-carts/${bookingCartId}/workshops/${workshop.workshopId}/quantity/1`);

      toast.success("Đã thêm workshop vào giỏ hàng!", { icon: false });
    } catch (err) {
      console.error("Lỗi thêm vào giỏ hàng:", err);
      if (err.response && err.response.status === 401) {
        toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!", { icon: false });
        return;
      }
      toast.error("Không thể đặt lịch workshop!", { icon: false });
    } finally {
      setLoading(false);
    }
  };

  if (!workshop)
    return (
      <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <div className="text-center">
          <div className="spinner-border" style={{ color: 'var(--edu-secondary)' }} role="status" />
          <p className="mt-3 text-muted">Đang tải workshop...</p>
        </div>
      </div>
    );

  const imageUrl = workshop.image
    ? `http://localhost:8080/api/public/workshops/image/${workshop.image}`
    : null;

  const fillPercent = workshop.maxParticipants
    ? Math.min(Math.round(((workshop.maxParticipants - (workshop.quantity || 0)) / workshop.maxParticipants) * 100), 100)
    : 50;

  const scheduleDate = workshop.startTime
    ? new Date(workshop.startTime).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "TBD";

  const startTimeStr = workshop.startTime
    ? new Date(workshop.startTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    : "";

  const endTimeStr = workshop.endTime
    ? new Date(workshop.endTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} hideProgressBar closeOnClick pauseOnHover={false} theme="colored" icon={false} />

      {/* Hero Section */}
      <section className="position-relative overflow-hidden" style={{ height: 600, width: '100%' }}>
        <div className="position-absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 10 }} />
        <div
          className="w-100 h-100"
          style={{
            backgroundImage: imageUrl ? `url(${imageUrl})` : 'linear-gradient(135deg, var(--edu-primary-container), var(--edu-secondary-container))',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="position-absolute" style={{ bottom: 0, left: 0, right: 0, zIndex: 20, paddingBottom: 64 }}>
          <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
            <div style={{ maxWidth: 768 }}>
              <div className="d-inline-flex align-items-center gap-2 mb-4" style={{ backgroundColor: 'var(--edu-secondary-container)', color: 'var(--edu-on-secondary-container)', padding: '4px 12px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em' }}>
                  {workshopType?.workshopTypeName || "PREMIUM WORKSHOP"}
                </span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-headline)', fontSize: 56, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: 'white', marginBottom: 24 }}>
                {workshop.workshopName}
              </h1>
              <div className="d-flex flex-wrap align-items-center gap-4" style={{ color: 'rgba(255,255,255,0.9)' }}>
                <div className="d-flex align-items-center gap-2">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600 }}>{scheduleDate}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                    <span className="material-symbols-outlined">schedule</span>
                    <span style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600 }}>
                      {startTimeStr}{startTimeStr && endTimeStr ? " - " : ""}{endTimeStr || "TBD"}
                    </span>
                  </div>
                {workshop.specialPrice && (
                  <div className="d-flex align-items-center gap-2">
                    <span className="material-symbols-outlined">payments</span>
                    <span style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600 }}>
                      ${(workshop.specialPrice / 100).toFixed(2)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section style={{ padding: 'var(--section-gap) 0' }}>
        <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
          <div className="row g-5">
            {/* Main Content */}
            <div className="col-lg-8">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
                {/* Overview */}
                <div>
                  <h2 className="section-title-lg mb-4" style={{ borderLeft: '4px solid var(--edu-secondary-container)', paddingLeft: 24 }}>
                    Workshop Overview
                  </h2>
                  <p className="text-muted" style={{ fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.6 }}>
                    {workshop.description || "Elevate your design career with our intensive, hands-on workshop. This comprehensive program is crafted for professionals looking to bridge the gap between aesthetic excellence and user-centric functionality."}
                  </p>
                </div>

                {/* What You'll Learn */}
                <div>
                  <h2 className="section-title-lg mb-4">What You'll Learn</h2>
                  <div className="row g-4">
                    {learningOutcomes.map((item, i) => (
                      <div key={i} className="col-md-6">
                        <div className="bento-inner p-4" style={{ backgroundColor: 'var(--edu-surface-container-lowest)', border: '1px solid var(--edu-outline-variant)', borderRadius: 12, transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s' }}
                          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                          <span className="material-symbols-outlined mb-3" style={{ fontSize: 36, color: 'var(--edu-secondary)', fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                          <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                          <p className="text-muted mb-0">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed Agenda */}
                <div>
                  <h2 className="section-title-lg mb-4">Detailed Agenda</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                    {agendaItems.map((item, i) => (
                      <div key={i} className="d-flex gap-4" style={{ position: 'relative' }}>
                        <div className="d-flex flex-column align-items-center">
                          <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--edu-primary-fixed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-headline)', fontWeight: 700, color: 'var(--edu-primary)' }}>
                            {String(i + 1).padStart(2, '0')}
                          </div>
                          {i < agendaItems.length - 1 && (
                            <div style={{ width: 2, flex: 1, backgroundColor: 'var(--edu-outline-variant)', marginTop: 8 }} />
                          )}
                        </div>
                        <div style={{ paddingBottom: 32 }}>
                          <p style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, color: 'var(--edu-secondary)', marginBottom: 4 }}>{item.time}</p>
                          <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                          <p className="text-muted mb-0">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Speaker Bio */}
                <div className="d-flex flex-column flex-md-row gap-4 p-4" style={{ backgroundColor: 'var(--edu-surface-container-low)', borderRadius: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 128, height: 128, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '4px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--edu-surface-container-high)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 48, color: 'var(--edu-outline)' }}>person</span>
                  </div>
                  <div>
                    <p style={{ color: 'var(--edu-secondary)', fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Lead Instructor</p>
                    <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: 32, fontWeight: 700, marginBottom: 8 }}>{workshop.instructor || "Chuyên gia hàng đầu"}</h2>
                    <p className="fst-italic text-muted mb-3">Principal Designer & former Senior UX Lead at top tech company.</p>
                    <p className="text-muted">With over 12 years of experience, our instructor has shaped the digital experiences of millions, specializing in creating accessible design frameworks.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="col-lg-4">
              <div style={{ position: 'sticky', top: 112, display: 'flex', flexDirection: 'column', gap: 32 }}>
                {/* Info Card */}
                <div style={{ backgroundColor: 'var(--edu-surface-container-lowest)', border: '1px solid var(--edu-outline-variant)', borderRadius: 16, padding: 32, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, marginBottom: 24 }}>Thông tin nhanh</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="d-flex align-items-center gap-3">
                      <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: 'var(--edu-surface-container-low)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--edu-secondary)' }}>location_on</span>
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)', margin: 0 }}>Location</p>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, margin: 0 }}>{workshop.address || "To be announced"}</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: 'var(--edu-surface-container-low)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--edu-secondary)' }}>schedule</span>
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)', margin: 0 }}>Duration</p>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, margin: 0 }}>{workshop.duration ? `${workshop.duration} phút` : "Full Day"}</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: 'var(--edu-surface-container-low)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--edu-secondary)' }}>signal_cellular_alt</span>
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 500, color: 'var(--edu-on-surface-variant)', margin: 0 }}>Level</p>
                        <p style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, margin: 0 }}>Intermediate to Advanced</p>
                      </div>
                    </div>
                  </div>

                  {/* Seats Progress */}
                  <div style={{ marginTop: 32, paddingTop: 32, borderTop: '1px solid var(--edu-outline-variant)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700 }}>Seats Remaining</span>
                      <span style={{ fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, color: 'var(--edu-secondary)' }}>
                        {workshop.quantity || '?'} / {workshop.maxParticipants || '?'}
                      </span>
                    </div>
                    <div style={{ height: 8, width: '100%', backgroundColor: 'var(--edu-surface-container-high)', borderRadius: 9999, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${100 - fillPercent}%`, backgroundColor: 'var(--edu-secondary-container)', borderRadius: 9999, transition: 'all 1s' }} />
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--edu-on-surface-variant)', marginTop: 8 }}>Act fast! This session is almost sold out.</p>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={loading}
                    className="w-100 d-flex align-items-center justify-content-center gap-2 mt-4"
                    style={{
                      backgroundColor: 'var(--edu-secondary-container)',
                      color: 'var(--edu-on-secondary-container)',
                      fontFamily: 'var(--font-headline)',
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      padding: '16px 24px',
                      border: 'none',
                      borderRadius: 12,
                      transition: 'all 0.2s',
                      opacity: loading ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'scale(0.95)'; } }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
                  >
                    {loading ? "Đang thêm..." : "Đăng Ký Tham Gia"}
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>

                {/* Newsletter CTA */}
                <div style={{ backgroundColor: 'var(--edu-primary-container)', color: 'var(--edu-on-primary-container)', padding: 32, borderRadius: 16, position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, marginBottom: 8 }}>Stay Updated</h3>
                    <p style={{ fontSize: 14, opacity: 0.8, marginBottom: 24 }}>Get notified about upcoming design workshops and early bird discounts.</p>
                    <input
                      type="email"
                      placeholder="Your email address"
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: 'white',
                        borderRadius: 8,
                        padding: '8px 16px',
                        marginBottom: 16,
                        outline: 'none',
                      }}
                    />
                    <button
                      className="w-100"
                      style={{
                        backgroundColor: 'white',
                        color: 'var(--edu-primary-container)',
                        fontFamily: 'var(--font-headline)',
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        padding: '8px 16px',
                        border: 'none',
                        borderRadius: 8,
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--edu-secondary-fixed)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Workshops */}
      <section style={{ backgroundColor: 'var(--edu-surface-container-low)', padding: 'var(--section-gap) 0' }}>
        <div className="container" style={{ maxWidth: 'var(--container-max)' }}>
          <div className="d-flex flex-wrap justify-content-between align-items-end mb-5">
            <div>
              <h2 className="section-title-lg mb-2">Related Workshops</h2>
              <p className="text-muted">Continue your learning journey with these curated sessions.</p>
            </div>
            <a href="/products" className="d-flex align-items-center gap-2 text-decoration-none" style={{ color: 'var(--edu-secondary)', fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>
              View All Workshops
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>east</span>
            </a>
          </div>
          <div className="row g-4">
            {relatedWorkshops.map((rw) => (
              <div key={rw.id} className="col-md-4">
                <div
                  className="workshop-card-new h-100 d-flex flex-column"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/workshop/${rw.id}`)}
                >
                  <div className="position-relative overflow-hidden" style={{ height: 192 }}>
                    <div
                      className="w-100 h-100"
                      style={{ background: rw.bg, transition: 'transform 0.5s' }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    <div className="position-absolute" style={{ top: 16, right: 16, padding: '4px 12px', borderRadius: 9999, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', fontFamily: 'var(--font-headline)', fontSize: 14, fontWeight: 700 }}>
                      {rw.price}
                    </div>
                  </div>
                  <div className="p-4 d-flex flex-column gap-3 flex-grow-1">
                    <p style={{ color: 'var(--edu-secondary)', fontFamily: 'var(--font-headline)', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>
                      {rw.category}
                    </p>
                    <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 600, color: 'var(--edu-on-surface)', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--edu-secondary)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--edu-on-surface)'}
                    >
                      {rw.title}
                    </h3>
                    <div className="d-flex align-items-center gap-3" style={{ color: 'var(--edu-on-surface-variant)', fontSize: 14 }}>
                      <span className="d-flex align-items-center gap-1">
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>calendar_month</span>
                        {rw.date}
                      </span>
                      <span className="d-flex align-items-center gap-1">
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>group</span>
                        {rw.seats}
                      </span>
                    </div>
                    <button
                      className="btn w-100 mt-auto"
                      style={{
                        padding: '8px 16px',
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
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
