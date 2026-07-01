package com.duchoa.example05.service.impl;

import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.entity.WorkshopType;
import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.exceptions.APIException;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.payloads.BookingCartDTO;
import com.duchoa.example05.payloads.WorkshopDTO;
import com.duchoa.example05.payloads.WorkshopResponse;
import com.duchoa.example05.repository.BookingCartRepo;
import com.duchoa.example05.repository.WorkshopTypeRepo;
import com.duchoa.example05.repository.WorkshopRepo;
import com.duchoa.example05.service.BookingCartService;
import com.duchoa.example05.service.FileService;
import com.duchoa.example05.service.WorkshopService;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Optional;

@Transactional
@Service
public class WorkshopServiceImpl implements WorkshopService {

    private final WorkshopRepo workshopRepo;

    private final WorkshopTypeRepo workshopTypeRepo;

    private final BookingCartRepo cartRepo;

    private final BookingCartService cartService;

    private final FileService fileService;

    private final ModelMapper modelMapper;

    @Value("${project.image}")
    private String path;

    public WorkshopServiceImpl(ModelMapper modelMapper, FileService fileService, BookingCartService cartService, BookingCartRepo cartRepo, WorkshopTypeRepo workshopTypeRepo, WorkshopRepo workshopRepo) {
        this.modelMapper = modelMapper;
        this.fileService = fileService;
        this.cartService = cartService;
        this.cartRepo = cartRepo;
        this.workshopTypeRepo = workshopTypeRepo;
        this.workshopRepo = workshopRepo;
    }

    @Override
    public WorkshopDTO addWorkshop(Long workshopTypeId, Workshop workshop) {
        WorkshopType workshopType = workshopTypeRepo.findById(workshopTypeId)
                .orElseThrow(() -> new ResourceNofFoundException("WorkshopType", "WorkshopType Id", workshopTypeId));

        boolean isWorkshopNotPresent = true;

        List<Workshop> workshops = workshopType.getWorkshops();

        for (Workshop value : workshops) {
            if (value.getWorkshopName().equals(workshop.getWorkshopName())
                    && value.getWorkshopDescription().equals(workshop.getWorkshopDescription())
            ) {
                isWorkshopNotPresent = false;
                break;
            }
        }

        if(isWorkshopNotPresent) {
            workshop.setImage("default.png");

            workshop.setWorkshopType(workshopType);

            double specialPrice = workshop.getPrice() - ((workshop.getDiscount() * 0.01) * workshop.getPrice());

            workshop.setSpecialPrice(specialPrice);

            Workshop savedWorkshop = workshopRepo.save(workshop);

            return modelMapper.map(savedWorkshop, WorkshopDTO.class);
        } else {
            throw new APIException("Workshop already exists!");
        }
    }

    @Override
    public WorkshopResponse getAllWorkshops(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Workshop> pageWorkshops = workshopRepo.findAll(pageDetails);

        List<Workshop> allWorkshops = pageWorkshops.getContent();

        List<WorkshopDTO> workshopDTOS = allWorkshops.stream()
                .map(workshop -> {
                    WorkshopDTO dto = new WorkshopDTO();
                    dto.setWorkshopId(workshop.getWorkshopId());
                    dto.setWorkshopName(workshop.getWorkshopName());
                    dto.setImage(workshop.getImage());
                    dto.setWorkshopDescription(workshop.getWorkshopDescription());
                    dto.setQuantity(workshop.getQuantity());
                    dto.setPrice(workshop.getPrice());
                    dto.setDiscount(workshop.getDiscount());
                    dto.setSpecialPrice(workshop.getSpecialPrice());
                    dto.setStartTime(workshop.getStartTime());
                    dto.setEndTime(workshop.getEndTime());
                    dto.setMaxParticipants(workshop.getMaxParticipants());
                    dto.setDuration(workshop.getDuration());
                    dto.setInstructor(workshop.getInstructor());
                    dto.setAddress(workshop.getAddress());

                    if (workshop.getWorkshopType() != null) {
                        dto.setWorkshopTypeId(workshop.getWorkshopType().getWorkshopTypeId());
                    }

                    return dto;
                })
                .toList();

        WorkshopResponse workshopResponse = new WorkshopResponse();

        workshopResponse.setContent(workshopDTOS);
        workshopResponse.setPageNumber(pageWorkshops.getNumber());
        workshopResponse.setPageSize(pageWorkshops.getSize());
        workshopResponse.setTotalElements(pageWorkshops.getTotalElements());
        workshopResponse.setTotalPages(pageWorkshops.getTotalPages());
        workshopResponse.setLastPage(pageWorkshops.isLast());

        return workshopResponse;
    }

    @Override
    public WorkshopResponse searchByWorkshopType(Long workshopTypeId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Workshop> pageWorkshops = workshopRepo.findByWorkshopType_WorkshopTypeId(workshopTypeId, pageDetails);

        List<Workshop> workshops = pageWorkshops.getContent();

        List<WorkshopDTO> workshopDTOS = workshops.stream()
                .map(workshop -> modelMapper.map(workshop, WorkshopDTO.class))
                .toList();

        WorkshopResponse workshopResponse = new WorkshopResponse();

        workshopResponse.setContent(workshopDTOS);
        workshopResponse.setPageNumber(pageWorkshops.getNumber());
        workshopResponse.setPageSize(pageWorkshops.getSize());
        workshopResponse.setTotalElements(pageWorkshops.getTotalElements());
        workshopResponse.setTotalPages(pageWorkshops.getTotalPages());
        workshopResponse.setLastPage(pageWorkshops.isLast());

        return workshopResponse;
    }

    @Override
    public WorkshopDTO updateWorkshop(Long workshopId, Workshop workshop) {
        Workshop workshopFromDB = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "Workshop Id", workshopId));

        if(workshopFromDB == null) {
            throw new APIException("Workshop not found with id: " + workshopId);
        }

        workshop.setImage(workshopFromDB.getImage());
        workshop.setWorkshopId(workshopId);
        workshop.setWorkshopType(workshopFromDB.getWorkshopType());

        double specialPrice = workshop.getPrice() - ((workshop.getDiscount() * 0.01) * workshop.getPrice());

        workshop.setSpecialPrice(specialPrice);

        Workshop savedWorkshop = workshopRepo.save(workshop);

        List<BookingCart> carts = cartRepo.findCartByProductId(workshopId);

        List<BookingCartDTO> cartDTOs = carts.stream().map(cart -> {
            BookingCartDTO cartDTO = modelMapper.map(cart, BookingCartDTO.class);

            List<WorkshopDTO> products = cart.getBookingItems().stream().map(p -> modelMapper.map(p.getWorkshop(), WorkshopDTO.class)).toList();

            cartDTO.setProducts(products);

            return cartDTO;
        }).toList();

        cartDTOs.forEach(cart -> cartService.updateWorkshopInCarts(cart.getBookingCartId(), workshopId));

        return modelMapper.map(savedWorkshop, WorkshopDTO.class);
    }

    @Override
    public WorkshopDTO updateWorkshopImage(Long workshopId, MultipartFile image) throws IOException {
        Workshop workshopFromDb = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "Workshop Id", workshopId));

        if(workshopFromDb == null) {
            throw new APIException("Workshop not found with id: " + workshopId);
        }

        String fileName = fileService.uploadImage(path, image);

        workshopFromDb.setImage(fileName);

        Workshop updatedWorkshop = workshopRepo.save(workshopFromDb);

        return modelMapper.map(updatedWorkshop, WorkshopDTO.class);
    }

    @Override
    public InputStream getWorkshopImage(String fileName) throws FileNotFoundException {
        return fileService.getResource(path, fileName);
    }

    @Override
    public WorkshopResponse searchWorkshopByKeyword(String keyword, Long workshopTypeId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Workshop> pageWorkshops = (workshopTypeId != 0 && workshopTypeId != null)
                ? workshopRepo.findByWorkshopNameContainingIgnoreCaseAndWorkshopType_WorkshopTypeId(keyword, workshopTypeId, pageDetails)
                : workshopRepo.findByWorkshopNameContainingIgnoreCase(keyword, pageDetails);

        List<Workshop> workshops = pageWorkshops.getContent();

        List<WorkshopDTO> workshopDTOS = workshops.stream()
                .map(workshop -> modelMapper.map(workshop, WorkshopDTO.class))
                .toList();

        WorkshopResponse workshopResponse = new WorkshopResponse();

        workshopResponse.setContent(workshopDTOS);
        workshopResponse.setPageNumber(pageWorkshops.getNumber());
        workshopResponse.setPageSize(pageWorkshops.getSize());
        workshopResponse.setTotalElements(pageWorkshops.getTotalElements());
        workshopResponse.setTotalPages(pageWorkshops.getTotalPages());
        workshopResponse.setLastPage(pageWorkshops.isLast());

        return workshopResponse;
    }

    @Override
    public String deleteWorkshop(Long workshopId) {
        Workshop workshop = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "Workshop Id", workshopId));

        List<BookingCart> carts = cartRepo.findCartByProductId(workshopId);

        carts.forEach(cart -> cartService.deleteWorkshopFromCart(cart.getBookingCartId(), workshopId));

        workshopRepo.delete(workshop);

        return "Workshop with workshopId: " + workshopId + " deleted successfully!";
    }

    @Override
    public WorkshopDTO getWorkshopById(Long workshopId) {
        Optional<Workshop> workshopOptional = workshopRepo.findById(workshopId);

        if(workshopOptional.isPresent()) {
            Workshop workshop = workshopOptional.get();
            return modelMapper.map(workshop, WorkshopDTO.class);
        } else {
            throw new ResourceNofFoundException("Workshop", "Workshop Id", workshopId);
        }
    }
}
