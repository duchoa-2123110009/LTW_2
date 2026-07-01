package com.duchoa.example05.payloads;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WorkshopDTO {

    private Long workshopId;
    private String workshopName;
    private String image;
    private String workshopDescription;
    private Integer quantity;
    private double price;
    private double discount;
    private double specialPrice;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Integer maxParticipants;
    private Integer duration;
    private String instructor;

    private String address;

    private Long workshopTypeId;
}
