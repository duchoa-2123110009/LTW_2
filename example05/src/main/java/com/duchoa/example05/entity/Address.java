package com.duchoa.example05.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "addresses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long addressId;

    // ================= STREET =================
    @NotBlank(message = "Vui lòng nhập tên đường")
    @Size(min = 5, message = "Tên đường phải có ít nhất 5 ký tự")
    private String street;

    // ================= BUILDING NAME =================
    @NotBlank(message = "Vui lòng nhập tên tòa nhà")
    @Size(min = 5, message = "Tên tòa nhà phải có ít nhất 5 ký tự")
    private String buildingName;

    // ================= CITY =================
    @NotBlank(message = "Vui lòng nhập tên thành phố")
    @Size(min = 3, message = "Tên thành phố phải có ít nhất 3 ký tự")
    private String city;

    // ================= STATE =================
    @NotBlank(message = "Vui lòng nhập tên tỉnh / bang")
    @Size(min = 2, message = "Tên tỉnh / bang phải có ít nhất 2 ký tự")
    private String state;

    // ================= COUNTRY =================
    @NotBlank(message = "Vui lòng nhập tên quốc gia")
    @Size(min = 2, message = "Tên quốc gia phải có ít nhất 2 ký tự")
    private String country;

    // ================= PINCODE =================
    @NotBlank(message = "Vui lòng nhập mã bưu chính")
    @Pattern(
        regexp = "\\d{5,6}",
        message = "Mã bưu chính phải gồm 5–6 chữ số"
    )
    private String pincode;

    // ================= USERS =================
    @ManyToMany(mappedBy = "addresses")
    private List<User> users = new ArrayList<>();

    // ================= CUSTOM CONSTRUCTOR =================
    public Address(
        String pincode,
        String country,
        String state,
        String city,
        String buildingName,
        String street
    ) {
        this.pincode = pincode;
        this.country = country;
        this.state = state;
        this.city = city;
        this.buildingName = buildingName;
        this.street = street;
    }
}
