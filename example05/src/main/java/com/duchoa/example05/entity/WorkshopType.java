package com.duchoa.example05.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
@Table(name = "workshop_types")
@NoArgsConstructor
@AllArgsConstructor
public class WorkshopType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long workshopTypeId;

    @NotBlank
    @Size(min = 5, message = "Workshop type name must be at least 5 characters long")
    private String workshopTypeName;

    @OneToMany(mappedBy = "workshopType", cascade = CascadeType.ALL)
    private List<Workshop> workshops;
}
