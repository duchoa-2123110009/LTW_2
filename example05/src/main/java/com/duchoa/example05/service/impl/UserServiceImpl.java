package com.duchoa.example05.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.duchoa.example05.config.AppConstants;
import com.duchoa.example05.entity.Address;
import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.entity.Role;
import com.duchoa.example05.entity.User;
import com.duchoa.example05.exceptions.APIException;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.payloads.AddressDTO;
import com.duchoa.example05.payloads.BookingCartDTO;
import com.duchoa.example05.payloads.WorkshopDTO;
import com.duchoa.example05.payloads.UserDTO;
import com.duchoa.example05.payloads.UserResponse;
import com.duchoa.example05.repository.AddressRepo;
import com.duchoa.example05.repository.RoleRepo;
import com.duchoa.example05.repository.UserRepo;
import com.duchoa.example05.service.BookingCartService;
import com.duchoa.example05.service.UserService;

import jakarta.transaction.Transactional;

@Transactional
@Service
public class UserServiceImpl implements UserService {

    private final UserRepo userRepo;
    private final RoleRepo roleRepo;
    private final AddressRepo addressRepo;
    private final BookingCartService cartService;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(
            UserRepo userRepo,
            RoleRepo roleRepo,
            AddressRepo addressRepo,
            PasswordEncoder passwordEncoder,
            ModelMapper modelMapper,
            BookingCartService cartService) {

        this.userRepo = userRepo;
        this.roleRepo = roleRepo;
        this.addressRepo = addressRepo;
        this.passwordEncoder = passwordEncoder;
        this.modelMapper = modelMapper;
        this.cartService = cartService;
    }

    @Override
    public String deleteUser(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() ->
                        new ResourceNofFoundException("Người dùng", "userId", userId));

        userRepo.delete(user);

        return "Xóa người dùng có ID = " + userId + " thành công";
    }

    @Override
    public UserResponse getAllUsers(
            Integer pageNumber,
            Integer pageSize,
            String sortBy,
            String sortOrder) {

        Sort sort = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(pageNumber, pageSize, sort);
        Page<User> pageUsers = userRepo.findAll(pageable);

        if (pageUsers.isEmpty()) {
            throw new APIException("Không có người dùng nào trong hệ thống");
        }

        List<UserDTO> userDTOs = pageUsers.getContent().stream().map(user -> {
            UserDTO dto = modelMapper.map(user, UserDTO.class);

            if (!user.getAddresses().isEmpty()) {
                dto.setAddress(
                        modelMapper.map(
                                user.getAddresses().get(0),
                                AddressDTO.class
                        )
                );
            }
            return dto;
        }).collect(Collectors.toList());

        UserResponse response = new UserResponse();
        response.setContent(userDTOs);
        response.setPageNumber(pageUsers.getNumber());
        response.setPageSize(pageUsers.getSize());
        response.setTotalElements(pageUsers.getTotalElements());
        response.setTotalPages(pageUsers.getTotalPages());
        response.setLastPage(pageUsers.isLast());

        return response;
    }

    @Override
    public UserDTO getUserById(Long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() ->
                        new ResourceNofFoundException("Người dùng", "userId", userId));

        UserDTO userDTO = modelMapper.map(user, UserDTO.class);

        if (!user.getAddresses().isEmpty()) {
            userDTO.setAddress(
                    modelMapper.map(user.getAddresses().get(0), AddressDTO.class)
            );
        }

        return userDTO;
    }

    @Override
    public UserDTO getUserByEmail(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNofFoundException("Người dùng", "email", email));

        if (user.getBookingCart() == null) {
            BookingCart cart = new BookingCart();
            cart.setUser(user);
            cart.setTotalPrice(0.0);
            cartService.createCart(cart);
            user.setBookingCart(cart);
        }

        UserDTO userDTO = modelMapper.map(user, UserDTO.class);

        if (!user.getAddresses().isEmpty()) {
            userDTO.setAddress(
                    modelMapper.map(user.getAddresses().get(0), AddressDTO.class)
            );
        }

        if (user.getBookingCart() != null) {
            BookingCartDTO cartDTO = modelMapper.map(user.getBookingCart(), BookingCartDTO.class);

            List<WorkshopDTO> products = user.getBookingCart()
                    .getBookingItems()
                    .stream()
                    .map(item -> modelMapper.map(item.getWorkshop(), WorkshopDTO.class))
                    .collect(Collectors.toList());

            cartDTO.setProducts(products);
            userDTO.setCart(cartDTO);
        }

        return userDTO;
    }

    @Override
    public UserDTO registerUser(UserDTO userDTO) {
        try {
            User user = modelMapper.map(userDTO, User.class);

            BookingCart cart = new BookingCart();
            cart.setUser(user);
            user.setBookingCart(cart);

            Role role;
            if (userDTO.getRoleName() != null && userDTO.getRoleName().equals("ADMIN")) {
                role = roleRepo.findByRoleName("ADMIN")
                        .orElseThrow(() -> new APIException("Không tìm thấy quyền ADMIN"));
            } else {
                role = roleRepo.findById(AppConstants.USER_ID)
                        .orElseThrow(() -> new APIException("Không tìm thấy quyền USER"));
            }
            user.getRoles().add(role);

            AddressDTO ad = userDTO.getAddress();

            Address address = addressRepo
                    .findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                            ad.getCountry(),
                            ad.getState(),
                            ad.getCity(),
                            ad.getPincode(),
                            ad.getStreet(),
                            ad.getBuildingName()
                    );

            if (address == null) {
                address = new Address(
                        ad.getPincode(),
                        ad.getCountry(),
                        ad.getState(),
                        ad.getCity(),
                        ad.getBuildingName(),
                        ad.getStreet()
                );
                address = addressRepo.save(address);
            }

            user.setAddresses(List.of(address));

            User savedUser = userRepo.save(user);

            UserDTO result = modelMapper.map(savedUser, UserDTO.class);
            result.setAddress(modelMapper.map(address, AddressDTO.class));

            return result;

        } catch (DataIntegrityViolationException e) {
            throw new APIException(
                    "Email đã tồn tại trong hệ thống: " + userDTO.getEmail()
            );
        }
    }

    @Override
    public UserDTO updateUser(Long userId, UserDTO userDTO) {
        User user = userRepo.findById(userId)
                .orElseThrow(() ->
                        new ResourceNofFoundException("Người dùng", "userId", userId));

        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setMobileNumber(userDTO.getMobileNumber());
        user.setEmail(userDTO.getEmail());
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));

        if (userDTO.getAddress() != null) {
            AddressDTO ad = userDTO.getAddress();

            Address address = addressRepo
                    .findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                            ad.getCountry(),
                            ad.getState(),
                            ad.getCity(),
                            ad.getPincode(),
                            ad.getStreet(),
                            ad.getBuildingName()
                    );

            if (address == null) {
                address = new Address(
                        ad.getPincode(),
                        ad.getCountry(),
                        ad.getState(),
                        ad.getCity(),
                        ad.getBuildingName(),
                        ad.getStreet()
                );
                address = addressRepo.save(address);
            }

            user.setAddresses(List.of(address));
        }

        UserDTO result = modelMapper.map(user, UserDTO.class);
        result.setAddress(
                modelMapper.map(user.getAddresses().get(0), AddressDTO.class)
        );

        return result;
    }
}
