package com.duchoa.example05.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.duchoa.example05.entity.Payment;

public interface PaymentRepo extends JpaRepository<Payment, Long> {
}
