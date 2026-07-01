package com.duchoa.example05.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingCartDTO {

    private Long bookingCartId;
    private Double totalPrice = 0.0;
    private List<WorkshopDTO> products = new ArrayList<>();
}
