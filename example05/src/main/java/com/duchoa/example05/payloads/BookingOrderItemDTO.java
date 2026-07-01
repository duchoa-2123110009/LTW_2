package com.duchoa.example05.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingOrderItemDTO {

    private Long bookingOrderItemId;
    private WorkshopDTO product;
    private Integer quantity;
    private double discount;
    private double orderedProductPrice;
}
