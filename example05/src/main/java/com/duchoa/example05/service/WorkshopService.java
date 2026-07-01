package com.duchoa.example05.service;

import org.springframework.web.multipart.MultipartFile;

import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.payloads.WorkshopDTO;
import com.duchoa.example05.payloads.WorkshopResponse;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;

public interface WorkshopService {

    WorkshopDTO addWorkshop(Long workshopTypeId, Workshop workshop);

    WorkshopResponse getAllWorkshops(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    WorkshopDTO getWorkshopById(Long workshopId);

    WorkshopResponse searchByWorkshopType(Long workshopTypeId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    WorkshopDTO updateWorkshop(Long workshopId, Workshop workshop);

    WorkshopDTO updateWorkshopImage(Long workshopId, MultipartFile image) throws IOException;

    InputStream getWorkshopImage(String fileName) throws FileNotFoundException;

    WorkshopResponse searchWorkshopByKeyword(String keyword, Long workshopTypeId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    String deleteWorkshop(Long workshopId);

}
