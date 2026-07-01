package com.duchoa.example05.service.impl;

import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.duchoa.example05.entity.WorkshopType;
import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.exceptions.APIException;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.payloads.WorkshopTypeDTO;
import com.duchoa.example05.payloads.WorkshopTypeResponse;
import com.duchoa.example05.repository.WorkshopTypeRepo;
import com.duchoa.example05.service.WorkshopTypeService;
import com.duchoa.example05.service.WorkshopService;

import java.util.List;
import java.util.Optional;

@Transactional
@Service
public class WorkshopTypeServiceImpl implements WorkshopTypeService {

    private final WorkshopTypeRepo workshopTypeRepo;

    private final WorkshopService workshopService;

    private final ModelMapper modelMapper;

    public WorkshopTypeServiceImpl(WorkshopTypeRepo workshopTypeRepo, WorkshopService workshopService, ModelMapper modelMapper) {
        this.workshopTypeRepo = workshopTypeRepo;
        this.workshopService = workshopService;
        this.modelMapper = modelMapper;
    }

    @Override
    public WorkshopTypeDTO createWorkshopType(WorkshopType workshopType) {
        WorkshopType savedWorkshopType = workshopTypeRepo.findByWorkshopTypeName(workshopType.getWorkshopTypeName());

        savedWorkshopType = workshopTypeRepo.save(workshopType);

        return modelMapper.map(savedWorkshopType, WorkshopTypeDTO.class);
    }

    @Override
    public WorkshopTypeResponse getWorkshopTypes(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<WorkshopType> pageWorkshopTypes = workshopTypeRepo.findAll(pageDetails);

        List<WorkshopType> workshopTypes = pageWorkshopTypes.getContent();

        List<WorkshopTypeDTO> workshopTypeDTOS = workshopTypes.stream()
                .map(workshopType -> modelMapper.map(workshopType, WorkshopTypeDTO.class))
                .toList();

        WorkshopTypeResponse workshopTypeResponse = new WorkshopTypeResponse();

        workshopTypeResponse.setContent(workshopTypeDTOS);
        workshopTypeResponse.setPageNumber(pageWorkshopTypes.getNumber());
        workshopTypeResponse.setPageSize(pageWorkshopTypes.getSize());
        workshopTypeResponse.setTotalElements(pageWorkshopTypes.getTotalElements());
        workshopTypeResponse.setTotalPages(pageWorkshopTypes.getTotalPages());
        workshopTypeResponse.setLastPage(pageWorkshopTypes.isLast());

        return workshopTypeResponse;
    }

    @Override
    public WorkshopTypeDTO updateWorkshopType(WorkshopType workshopType, Long workshopTypeId) {
        WorkshopType saveWorkshopType = workshopTypeRepo.findById(workshopTypeId)
                .orElseThrow(() -> new ResourceNofFoundException("WorkshopType", "WorkshopType Id", workshopTypeId));

        workshopType.setWorkshopTypeId(workshopTypeId);

        saveWorkshopType = workshopTypeRepo.save(workshopType);

        return modelMapper.map(saveWorkshopType, WorkshopTypeDTO.class);
    }

    @Override
    public WorkshopTypeDTO getWorkshopTypeById(Long workshopTypeId) {
        Optional<WorkshopType> optionalWorkshopType = workshopTypeRepo.findById(workshopTypeId);

        if(optionalWorkshopType.isPresent()) {
            WorkshopType workshopType = optionalWorkshopType.get();
            return modelMapper.map(workshopType, WorkshopTypeDTO.class);
        } else {
            throw new ResourceNofFoundException("WorkshopType", "WorkshopType Id", workshopTypeId);
        }
    }

    @Override
    public String deleteWorkshopType(Long workshopTypeId) {
        WorkshopType workshopType = workshopTypeRepo.findById(workshopTypeId)
                .orElseThrow(() -> new ResourceNofFoundException("WorkshopType", "WorkshopType Id", workshopTypeId));

        List<Workshop> workshops = workshopType.getWorkshops();

        workshops.forEach(workshop -> {
            workshopService.deleteWorkshop(workshop.getWorkshopId());
        });

        workshopTypeRepo.delete(workshopType);

        return "WorkshopType with workshopTypeId: " + workshopTypeId + " deleted successfully.";
    }
}
