import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import WorkshopCard from "./WorkshopCard";
import { toast } from "react-toastify";

export default function Workshop() {
  const location = useLocation();
  const selectedCategory = location.state?.workshopTypeId || null;
  const selectedCategoryName = location.state?.workshopTypeName || null;

  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search")?.trim().toLowerCase() || "";

  const [allWorkshops, setAllWorkshops] = useState([]);
  const [filteredWorkshops, setFilteredWorkshops] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await axiosClient.get("/api/public/workshops?pageSize=1000");
        const content = res.data?.content || [];
        const sorted = content.sort((a, b) => a.workshopId - b.workshopId);
        setAllWorkshops(sorted);
      } catch (error) {
        console.error("Lỗi tải workshop:", error);
        toast.error("Không thể tải danh sách workshop!");
      }
    };
    fetchAll();
  }, []);

  useEffect(() => {
    let filtered = allWorkshops;

    if (selectedCategory) {
      filtered = filtered.filter((w) => w.workshopTypeId === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter((w) =>
        w.workshopName.toLowerCase().includes(searchQuery)
      );
    }

    setFilteredWorkshops(filtered);
    setCurrentPage(1);
  }, [selectedCategory, allWorkshops, searchQuery]);

  const totalPages = Math.ceil(filteredWorkshops.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentWorkshops = filteredWorkshops.slice(
    startIndex,
    startIndex + pageSize
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="mt-4">
      <h4 className="fw-bold mb-3 text-center">
        {searchQuery
          ? `Kết quả tìm kiếm cho: "${searchQuery}"`
          : selectedCategory
          ? `Danh mục: ${selectedCategoryName}`
          : "Tất cả workshop"}
      </h4>

      <div className="row">
        {currentWorkshops.length > 0 ? (
          currentWorkshops.map((w) => (
            <WorkshopCard key={w.workshopId} workshop={w} />
          ))
        ) : (
          <p className="text-center text-muted fs-5 py-4">
            Không tìm thấy workshop nào phù hợp.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center mt-4 flex-wrap gap-2">
          <button
            className="btn btn-outline-primary btn-sm"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            &laquo; Trước
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`btn btn-sm ${
                i + 1 === currentPage
                  ? "btn-primary text-white"
                  : "btn-outline-primary"
              }`}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="btn btn-outline-primary btn-sm"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Sau &raquo;
          </button>
        </div>
      )}
    </section>
  );
}
