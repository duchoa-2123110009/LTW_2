package com.duchoa.example05.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "workshops")
public class Workshop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long workshopId;

    @NotBlank
    @Size(min = 3, message = "Workshop name must be at least 3 characters long")
    private String workshopName;

    private String image;

    @NotBlank
    @Size(min = 6, message = "Workshop description must be at least 6 characters long")
    private String workshopDescription;

    private Integer quantity;
    private Double price;
    private Double discount;
    private Double specialPrice;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Integer maxParticipants;
    private Integer duration;
    private String instructor;

    @NotBlank
    private String address;

    @ManyToOne
    @JoinColumn(name = "workshop_type_id")
    private WorkshopType workshopType;

    @OneToMany(mappedBy = "workshop", cascade = {CascadeType.PERSIST, CascadeType.MERGE}, fetch = FetchType.EAGER)
    private List<BookingItem> bookingItems = new ArrayList<>();

    @OneToMany(mappedBy = "workshop", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    private List<BookingOrderItem> bookingOrderItems = new ArrayList<>();
}
