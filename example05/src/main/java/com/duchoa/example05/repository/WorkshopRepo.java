package com.duchoa.example05.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.duchoa.example05.entity.Workshop;

public interface WorkshopRepo extends JpaRepository<Workshop, Long> {
    Page<Workshop> findByWorkshopNameLike(String keyword, Pageable pageDetails);
    Page<Workshop> findByWorkshopType_WorkshopTypeId(Long workshopTypeId, Pageable pageDetails);

    Page<Workshop> findByWorkshopNameContainingIgnoreCase(String keyword, Pageable pageable);
    Page<Workshop> findByWorkshopNameContainingIgnoreCaseAndWorkshopType_WorkshopTypeId(String keyword, Long workshopTypeId, Pageable pageable);


}
