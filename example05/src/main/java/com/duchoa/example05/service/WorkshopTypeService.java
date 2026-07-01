package com.duchoa.example05.service;

import com.duchoa.example05.entity.WorkshopType;
import com.duchoa.example05.payloads.WorkshopTypeDTO;
import com.duchoa.example05.payloads.WorkshopTypeResponse;

public interface WorkshopTypeService {

    WorkshopTypeDTO createWorkshopType(WorkshopType workshopType);

    WorkshopTypeResponse getWorkshopTypes(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    WorkshopTypeDTO updateWorkshopType(WorkshopType workshopType, Long workshopTypeId);

    WorkshopTypeDTO getWorkshopTypeById(Long workshopTypeId);

    String deleteWorkshopType(Long workshopTypeId);
}
