package com.duchoa.example05.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.duchoa.example05.config.AppConstants;
import com.duchoa.example05.entity.WorkshopType;
import com.duchoa.example05.payloads.WorkshopTypeDTO;
import com.duchoa.example05.payloads.WorkshopTypeResponse;
import com.duchoa.example05.service.WorkshopTypeService;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "Workshop Booking Application")
public class WorkshopTypeController {

    @Autowired
    private WorkshopTypeService workshopTypeService;

    @PostMapping("/admin/workshop-types")
    public ResponseEntity<WorkshopTypeDTO> createWorkshopType(@Valid @RequestBody WorkshopType workshopType) {
        WorkshopTypeDTO saveWorkshopType = workshopTypeService.createWorkshopType(workshopType);

        return new ResponseEntity<>(saveWorkshopType, HttpStatus.CREATED);
    }

    @GetMapping("/public/workshop-types")
    public ResponseEntity<WorkshopTypeResponse> getWorkshopTypes(@RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBERS, required = false) Integer pageNumber,
                                                          @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
                                                          @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_WORKSHOP_TYPES_BY, required = false) String sortBy,
                                                          @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder) {
        WorkshopTypeResponse workshopTypeResponse = workshopTypeService.getWorkshopTypes(
                pageNumber == 0 ? pageNumber : pageNumber - 1
                , pageSize,
                "id".equals(sortBy) ? "workshopTypeId" : sortBy, sortOrder);

        return new ResponseEntity<>(workshopTypeResponse, HttpStatus.OK);
    }

    @GetMapping("/public/workshop-types/{workshopTypeId}")
    public ResponseEntity<WorkshopTypeDTO> getWorkshopType(@PathVariable Long workshopTypeId) {
        WorkshopTypeDTO workshopTypeDTO = workshopTypeService.getWorkshopTypeById(workshopTypeId);
        return new ResponseEntity<>(workshopTypeDTO, HttpStatus.OK);
    }

    @PutMapping("/admin/workshop-types/{workshopTypeId}")
    public ResponseEntity<WorkshopTypeDTO> updateWorkshopType(@Valid @RequestBody WorkshopType workshopType,
                                                       @PathVariable Long workshopTypeId) {
        WorkshopTypeDTO updatedWorkshopType = workshopTypeService.updateWorkshopType(workshopType, workshopTypeId);
        return new ResponseEntity<>(updatedWorkshopType, HttpStatus.OK);
    }

    @DeleteMapping("/admin/workshop-types/{workshopTypeId}")
    public ResponseEntity<String> deleteWorkshopType(@PathVariable Long workshopTypeId) {
        String status = workshopTypeService.deleteWorkshopType(workshopTypeId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
