package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.duchoa.example05.entity.BookingOrderItem;

public interface BookingOrderItemRepo extends JpaRepository<BookingOrderItem, Long> {
}
