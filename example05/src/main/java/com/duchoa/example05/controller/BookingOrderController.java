package com.duchoa.example05.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.duchoa.example05.config.AppConstants;
import com.duchoa.example05.payloads.BookingOrderDTO;
import com.duchoa.example05.payloads.BookingOrderResponse;
import com.duchoa.example05.service.BookingOrderService;

import java.util.List;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "Workshop Booking Application")
public class BookingOrderController {

    @Autowired
    private BookingOrderService orderService;

    @PostMapping("/public/users/{emailId}/booking-carts/{cartId}/payments/{paymentMethod}/order")
    public ResponseEntity<BookingOrderDTO> orderProducts(@PathVariable String emailId,
                                                   @PathVariable Long cartId,
                                                   @PathVariable String paymentMethod) {
        BookingOrderDTO orderDTO = this.orderService.placeOrder(emailId, cartId, paymentMethod);
        return new ResponseEntity<>(orderDTO, HttpStatus.CREATED);
    }

    @GetMapping("/admin/booking-orders")
    public ResponseEntity<BookingOrderResponse> getAllOrders(
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBERS, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_ORDERS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder
    ) {
        BookingOrderResponse orderResponse = orderService.getAllOrders(pageNumber, pageSize, sortBy, sortOrder);
        return new ResponseEntity<>(orderResponse, HttpStatus.FOUND);
    }

    @GetMapping("/public/users/{emailId}/booking-orders")
    public ResponseEntity<List<BookingOrderDTO>> getOrdersByUser(@PathVariable String emailId) {
        List<BookingOrderDTO> orders = orderService.getOrdersByUser(emailId);
        return new ResponseEntity<>(orders, HttpStatus.FOUND);
    }

    @GetMapping("/public/users/{emailId}/booking-orders/{orderId}")
    public ResponseEntity<BookingOrderDTO> getOrderByIdAndUser(@PathVariable String emailId,
                                                         @PathVariable Long orderId) {
        BookingOrderDTO orderDTO = orderService.getOrder(emailId, orderId);
        return new ResponseEntity<>(orderDTO, HttpStatus.FOUND);
    }

    @PutMapping("/admin/users/{emailId}/booking-orders/{orderId}/orderStatus/{orderStatus}")
    public ResponseEntity<BookingOrderDTO> updateOrderStatusByAdmin(@PathVariable String emailId,
                                                              @PathVariable Long orderId,
                                                              @PathVariable String orderStatus) {
        BookingOrderDTO updatedOrder = orderService.updateOrder(emailId, orderId, orderStatus);
        return new ResponseEntity<>(updatedOrder, HttpStatus.OK);
    }
}
