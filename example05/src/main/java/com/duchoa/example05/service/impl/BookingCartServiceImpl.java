package com.duchoa.example05.service.impl;

import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.entity.BookingItem;
import com.duchoa.example05.entity.Workshop;
import com.duchoa.example05.exceptions.APIException;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.payloads.BookingCartDTO;
import com.duchoa.example05.payloads.WorkshopDTO;
import com.duchoa.example05.repository.BookingItemRepo;
import com.duchoa.example05.repository.BookingCartRepo;
import com.duchoa.example05.repository.WorkshopRepo;
import com.duchoa.example05.service.BookingCartService;

import java.util.List;

@Transactional
@Service
public class BookingCartServiceImpl implements BookingCartService {

    private final BookingCartRepo cartRepo;
    private final WorkshopRepo workshopRepo;
    private final BookingItemRepo cartItemRepo;
    private final ModelMapper modelMapper;

    public BookingCartServiceImpl(BookingCartRepo cartRepo, WorkshopRepo workshopRepo, BookingItemRepo cartItemRepo,
            ModelMapper modelMapper) {
        this.cartRepo = cartRepo;
        this.workshopRepo = workshopRepo;
        this.cartItemRepo = cartItemRepo;
        this.modelMapper = modelMapper;
    }

    @Override
    public BookingCartDTO addWorkshopToCart(Long cartId, Long workshopId, Integer quantity) {
        BookingCart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNofFoundException("BookingCart", "cartId", cartId));
        Workshop workshop = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "workshopId", workshopId));

        if (workshop.getQuantity() <= 0)
            throw new APIException("Workshop " + workshop.getWorkshopName() + " is sold out!");

        BookingItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, workshopId);

        if (cartItem == null) {
            BookingItem newCartItem = new BookingItem();
            newCartItem.setWorkshop(workshop);
            newCartItem.setBookingCart(cart);
            newCartItem.setQuantity(1);
            newCartItem.setDiscount(workshop.getDiscount());
            newCartItem.setProductPrice(workshop.getSpecialPrice());
            cartItemRepo.save(newCartItem);

            cart.setTotalPrice(cart.getTotalPrice() + workshop.getSpecialPrice());
        } else {
            int newQuantity = cartItem.getQuantity() + 1;
            cartItem.setQuantity(newQuantity);
            cartItem.setProductPrice(workshop.getSpecialPrice());
            cartItemRepo.save(cartItem);
            cart.setTotalPrice(cart.getTotalPrice() + workshop.getSpecialPrice());
        }

        cartRepo.save(cart);

        return mapCartToDTO(cart);
    }

    @Override
    public List<BookingCartDTO> getAllCarts() {
        List<BookingCart> carts = cartRepo.findAll();
        if (carts.isEmpty())
            throw new APIException("No booking carts found!");

        return carts.stream().map(this::mapCartToDTO).toList();
    }

    @Override
    public BookingCartDTO getCart(String emailId, Long cartId) {
        BookingCart cart = cartRepo.findCartByEmailAndCartId(emailId, cartId);
        if (cart == null)
            throw new ResourceNofFoundException("BookingCart", "cartId", cartId);
        return mapCartToDTO(cart);
    }

    @Override
    public BookingCartDTO updateWorkshopQuantityInCart(Long cartId, Long workshopId, Integer quantity) {
        BookingCart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNofFoundException("BookingCart", "cartId", cartId));

        BookingItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, workshopId);
        if (cartItem == null)
            throw new APIException("Workshop not found in cart!");

        Workshop workshop = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "workshopId", workshopId));

        if (quantity <= 0) {
            cart.setTotalPrice(cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity()));
            cartItemRepo.delete(cartItem);
        } else {
            double oldTotal = cartItem.getProductPrice() * cartItem.getQuantity();
            double newTotal = workshop.getSpecialPrice() * quantity;
            cart.setTotalPrice(cart.getTotalPrice() - oldTotal + newTotal);

            cartItem.setQuantity(quantity);
            cartItem.setProductPrice(workshop.getSpecialPrice());
            cartItemRepo.save(cartItem);
        }

        cartRepo.save(cart);
        return mapCartToDTO(cart);
    }

    @Override
    public void updateWorkshopInCarts(Long cartId, Long workshopId) {
        BookingCart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNofFoundException("BookingCart", "cartId", cartId));
        Workshop workshop = workshopRepo.findById(workshopId)
                .orElseThrow(() -> new ResourceNofFoundException("Workshop", "workshopId", workshopId));
        BookingItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, workshopId);

        if (cartItem == null)
            throw new APIException("Workshop not found in cart!");

        double cartPrice = cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity());
        cartItem.setProductPrice(workshop.getSpecialPrice());
        cart.setTotalPrice(cartPrice + (cartItem.getProductPrice() * cartItem.getQuantity()));
        cartItemRepo.save(cartItem);
    }

    @Override
    public String deleteWorkshopFromCart(Long cartId, Long workshopId) {
        BookingCart cart = cartRepo.findById(cartId)
                .orElseThrow(() -> new ResourceNofFoundException("BookingCart", "cartId", cartId));
        BookingItem cartItem = cartItemRepo.findCartItemByProductIdAndCartId(cartId, workshopId);
        if (cartItem == null)
            throw new ResourceNofFoundException("Workshop", "workshopId", workshopId);

        cart.setTotalPrice(cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity()));
        cartItemRepo.deleteCartItemByProductIdAndCartId(cartId, workshopId);

        return "Removed workshop " + cartItem.getWorkshop().getWorkshopName() + " from cart successfully!";
    }

    @Override
    public BookingCart createCart(BookingCart cart) {
        return cartRepo.save(cart);
    }

    private BookingCartDTO mapCartToDTO(BookingCart cart) {
        BookingCartDTO cartDTO = modelMapper.map(cart, BookingCartDTO.class);
        List<WorkshopDTO> workshopDTOS = cart.getBookingItems().stream().map(item -> {
            WorkshopDTO dto = modelMapper.map(item.getWorkshop(), WorkshopDTO.class);
            dto.setQuantity(item.getQuantity());
            return dto;
        }).toList();
        cartDTO.setProducts(workshopDTOS);
        return cartDTO;
    }
}
