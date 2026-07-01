package com.duchoa.example05.service;

import java.util.List;

import com.duchoa.example05.payloads.BookingOrderDTO;
import com.duchoa.example05.payloads.BookingOrderResponse;

public interface BookingOrderService {

    BookingOrderDTO placeOrder(String email, Long cartId, String paymentMethod);

    BookingOrderDTO getOrder(String emailId, Long orderId);

    List<BookingOrderDTO> getOrdersByUser(String emailId);

    BookingOrderResponse getAllOrders(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    BookingOrderDTO updateOrder(String emailId, Long orderId, String orderStatus);
}
