package com.duchoa.example05.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "booking_order_items")
@NoArgsConstructor
@AllArgsConstructor
public class BookingOrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookingOrderItemId;

    @ManyToOne
    @JoinColumn(name = "booking_order_id")
    private BookingOrder bookingOrder;

    @ManyToOne
    @JoinColumn(name = "workshop_id")
    private Workshop workshop;

    private Integer quantity;
    private double discount;
    private double orderProductPrice;
}
