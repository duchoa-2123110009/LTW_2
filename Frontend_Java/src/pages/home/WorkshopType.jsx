import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function WorkshopType() {
  const [workshopTypes, setWorkshopTypes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWorkshopTypes = async () => {
      try {
        const res = await axiosClient.get("/api/public/workshop-types?pageSize=8");
        setWorkshopTypes(res.data?.content || []);
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      }
    };
    fetchWorkshopTypes();
  }, []);

  return (
    <section className="py-4">
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {workshopTypes.map((wt) => (
          <div
            key={wt.workshopTypeId}
            className="d-flex align-items-center justify-content-center px-4 py-3 rounded-4 shadow-sm"
            style={{
              backgroundColor: 'var(--edu-surface)',
              border: '1px solid var(--edu-outline-variant)',
              minWidth: 140,
              cursor: "pointer",
              fontFamily: 'var(--font-headline)',
              fontWeight: 600,
              fontSize: 14,
              color: 'var(--edu-on-surface)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--edu-secondary-fixed)';
              e.currentTarget.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--edu-surface)';
              e.currentTarget.style.transform = 'none';
            }}
            onClick={() =>
              navigate("/products", {
                state: { workshopTypeId: wt.workshopTypeId, workshopTypeName: wt.workshopTypeName },
              })
            }
          >
            {wt.workshopTypeName}
          </div>
        ))}
      </div>
    </section>
  );
}
