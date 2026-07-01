package com.duchoa.example05.service;

import java.util.List;

import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.payloads.BookingCartDTO;

public interface BookingCartService {

    BookingCartDTO addWorkshopToCart(Long cartId, Long workshopId, Integer quantity);

    List<BookingCartDTO> getAllCarts();

    BookingCartDTO getCart(String emailId, Long cartId);

    BookingCartDTO updateWorkshopQuantityInCart(Long cartId, Long workshopId, Integer quantity);

    void updateWorkshopInCarts(Long cartId, Long workshopId);

    String deleteWorkshopFromCart(Long cartId, Long workshopId);

    BookingCart createCart(BookingCart cart);
}
