package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.duchoa.example05.entity.BookingCart;

import java.util.List;

public interface BookingCartRepo extends JpaRepository<BookingCart, Long> {
    @Query("SELECT c FROM BookingCart c WHERE c.user.email = ?1 AND c.bookingCartId = ?2")
    BookingCart findCartByEmailAndCartId(String email, Long cartId);

    @Query("SELECT c FROM BookingCart c JOIN FETCH c.bookingItems ci JOIN FETCH ci.workshop p WHERE p.workshopId = ?1")
    List<BookingCart> findCartByProductId(Long productId);
}
