package com.duchoa.example05.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.duchoa.example05.payloads.BookingCartDTO;
import com.duchoa.example05.service.BookingCartService;

import java.util.List;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "Workshop Booking Application")
public class BookingCartController {

    @Autowired
    private BookingCartService cartService;

    @PostMapping("/public/booking-carts/{cartId}/workshops/{workshopId}/quantity/{quantity}")
    public ResponseEntity<BookingCartDTO> addWorkshopToCart(@PathVariable Long cartId,
                                                    @PathVariable Long workshopId,
                                                    @PathVariable Integer quantity) {
        BookingCartDTO updatedCart = cartService.addWorkshopToCart(cartId, workshopId, quantity);
        return new ResponseEntity<>(updatedCart, HttpStatus.CREATED);
    }

    @GetMapping("/admin/booking-carts")
    public ResponseEntity<List<BookingCartDTO>> getCarts() {
        List<BookingCartDTO> carts = cartService.getAllCarts();
        return new ResponseEntity<>(carts, HttpStatus.OK);
    }

    @GetMapping("/public/users/{emailId}/booking-carts/{cartId}")
    public ResponseEntity<BookingCartDTO> getCartById(@PathVariable String emailId,
                                               @PathVariable Long cartId) {
        BookingCartDTO cart = cartService.getCart(emailId, cartId);
        return new ResponseEntity<>(cart, HttpStatus.OK);
    }

    @PutMapping("/public/booking-carts/{cartId}/workshops/{workshopId}/quantity/{quantity}")
    public ResponseEntity<BookingCartDTO> updateCartProduct(@PathVariable Long cartId,
                                                     @PathVariable Long workshopId,
                                                     @PathVariable Integer quantity) {
        BookingCartDTO updatedCart = cartService.updateWorkshopQuantityInCart(cartId, workshopId, quantity);
        return new ResponseEntity<>(updatedCart, HttpStatus.OK);
    }

    @DeleteMapping("/public/booking-carts/{cartId}/workshop/{workshopId}")
    public ResponseEntity<String> deleteWorkshopFromCart(@PathVariable Long cartId,
                                                         @PathVariable Long workshopId) {
        String status = cartService.deleteWorkshopFromCart(cartId, workshopId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
