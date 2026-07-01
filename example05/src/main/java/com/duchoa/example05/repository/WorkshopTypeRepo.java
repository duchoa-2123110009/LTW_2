package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.duchoa.example05.entity.WorkshopType;

public interface WorkshopTypeRepo extends JpaRepository<WorkshopType, Long> {
    WorkshopType findByWorkshopTypeName(String workshopTypeName);
}
