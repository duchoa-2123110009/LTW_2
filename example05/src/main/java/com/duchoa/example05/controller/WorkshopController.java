package com.duchoa.example05.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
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
import org.springframework.web.multipart.MultipartFile;

import com.duchoa.example05.config.AppConstants;
import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.payloads.WorkshopDTO;
import com.duchoa.example05.payloads.WorkshopResponse;
import com.duchoa.example05.service.WorkshopService;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "Workshop Booking Application")
public class WorkshopController {

    @Autowired
    private WorkshopService workshopService;

    @PostMapping("/admin/workshop-types/{workshopTypeId}/workshops")
    public ResponseEntity<WorkshopDTO> addWorkshop(@Valid @RequestBody Workshop workshop, @PathVariable Long workshopTypeId) {
        WorkshopDTO saveWorkshop = workshopService.addWorkshop(workshopTypeId, workshop);
        return new ResponseEntity<>(saveWorkshop, HttpStatus.CREATED);
    }

    @GetMapping("/public/workshops")
    public ResponseEntity<WorkshopResponse> getAllWorkshops(
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBERS, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_WORKSHOPS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder
    ) {
        WorkshopResponse workshopResponse = workshopService.getAllWorkshops(pageNumber == 0 ? pageNumber : pageNumber - 1, pageSize,"id".equals( sortBy) ? "workshopId" : sortBy, sortOrder);
        return new ResponseEntity<>(workshopResponse, HttpStatus.OK);
    }

    @GetMapping("/public/workshops/{workshopId}")
    public ResponseEntity<WorkshopDTO> getWorkshopById(@PathVariable Long workshopId) {
        WorkshopDTO workshopDTO = workshopService.getWorkshopById(workshopId);
        return new ResponseEntity<>(workshopDTO, HttpStatus.OK);
    }

    @GetMapping("/public/workshop-types/{workshopTypeId}/workshops")
    public ResponseEntity<WorkshopResponse> getWorkshopsByWorkshopType(
            @PathVariable Long workshopTypeId,
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBERS, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_WORKSHOPS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder
    ) {
        WorkshopResponse workshopResponse = workshopService.searchByWorkshopType(workshopTypeId, pageNumber == 0 ? pageNumber : pageNumber - 1, pageSize, "id".equals(sortBy) ? "workshopId" : sortBy, sortOrder);
        return new ResponseEntity<>(workshopResponse, HttpStatus.OK);
    }

    @GetMapping("/public/workshops/keyword/{keyword}")
    public ResponseEntity<WorkshopResponse> searchWorkshopsByKeyword(
            @PathVariable String keyword,
            @RequestParam(name = "workshopTypeId", defaultValue = "0", required = false) Long workshopTypeId,
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBERS, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_WORKSHOPS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder
    ) {
        WorkshopResponse workshopResponse = workshopService.searchWorkshopByKeyword(keyword, workshopTypeId, pageNumber == 0 ? pageNumber : pageNumber - 1, pageSize, "id".equals(sortBy) ? "workshopId" : sortBy, sortOrder);
        return new ResponseEntity<>(workshopResponse, HttpStatus.OK);
    }

    @GetMapping("/public/workshops/image/{fileName}")
    public ResponseEntity<InputStreamResource> getImage(@PathVariable String fileName) throws FileNotFoundException {
        InputStream imageStream = workshopService.getWorkshopImage(fileName);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.IMAGE_PNG);
        headers.setContentDispositionFormData("inline", fileName);
        return new ResponseEntity<>(new InputStreamResource(imageStream), headers, HttpStatus.OK);
    }

    @PutMapping("/admin/workshops/{workshopId}")
    public ResponseEntity<WorkshopDTO> updateWorkshop(@RequestBody Workshop workshop, @PathVariable Long workshopId) {
        WorkshopDTO updatedWorkshop = workshopService.updateWorkshop(workshopId, workshop);
        return new ResponseEntity<>(updatedWorkshop, HttpStatus.OK);
    }

    @PutMapping("/admin/workshops/{workshopId}/image")
    public ResponseEntity<WorkshopDTO> updateWorkshopImage(@PathVariable Long workshopId, @RequestParam("image") MultipartFile image) throws IOException {
        WorkshopDTO updatedWorkshop = workshopService.updateWorkshopImage(workshopId, image);
        return new ResponseEntity<>(updatedWorkshop, HttpStatus.OK);
    }

    @DeleteMapping("/admin/workshops/{workshopId}")
    public ResponseEntity<String> deleteWorkshop(@PathVariable Long workshopId) {
        String status = workshopService.deleteWorkshop(workshopId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
