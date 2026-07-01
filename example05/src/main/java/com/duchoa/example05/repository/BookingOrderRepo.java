package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.duchoa.example05.entity.BookingOrder;

import java.util.List;

public interface BookingOrderRepo extends JpaRepository<BookingOrder, Long> {

    @Query("SELECT o FROM BookingOrder o WHERE o.email = ?1 AND o.bookingOrderId = ?2")
    BookingOrder findOrderByEmailAndOrderId(String email, Long cartId);

    List<BookingOrder> findAllByEmail(String emailId);
}
