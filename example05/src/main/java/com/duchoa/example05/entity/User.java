package com.duchoa.example05.entity;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long userId;

    @NotBlank(message = "Tên không được để trống")
    @Size(min = 2, max = 20, message = "Tên phải từ 2 đến 20 ký tự")
    @Pattern(
        regexp = "^[A-Za-zÀ-ỹ\\s]+$",
        message = "Tên không được chứa số hoặc ký tự đặc biệt"
    )
    private String firstName;

    @NotBlank(message = "Họ không được để trống")
    @Size(min = 2, max = 20, message = "Họ phải từ 2 đến 20 ký tự")
    @Pattern(
        regexp = "^[A-Za-zÀ-ỹ\\s]+$",
        message = "Họ không được chứa số hoặc ký tự đặc biệt"
    )
    private String lastName;

    @NotBlank(message = "Số điện thoại không được để trống")
    private String mobileNumber;

    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không đúng định dạng")
    @Column(unique = true, nullable = false)
    private String email;

    @NotBlank(message = "Mật khẩu không được để trống")
    @Size(min = 6, message = "Mật khẩu phải có ít nhất 6 ký tự")
    private String password;

    @ManyToMany(cascade = CascadeType.MERGE, fetch = FetchType.EAGER)
    @JoinTable(
        name = "user_role",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();

    @ManyToMany(cascade = { CascadeType.PERSIST, CascadeType.MERGE })
    @JoinTable(
        name = "user_address",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "address_id")
    )
    private List<Address> addresses = new ArrayList<>();

    @OneToOne(
        mappedBy = "user",
        cascade = { CascadeType.PERSIST, CascadeType.MERGE },
        orphanRemoval = true
    )
    private BookingCart bookingCart;

    @AssertTrue(message = "Số điện thoại phải có 10 hoặc 11 chữ số")
    public boolean isPhoneLengthValid() {
        if (mobileNumber == null) return true;
        return mobileNumber.length() == 10 || mobileNumber.length() == 11;
    }

    @AssertTrue(message = "Số điện thoại phải bắt đầu bằng 09 hoặc +84")
    public boolean isPhonePrefixValid() {
        if (mobileNumber == null) return true;
        return mobileNumber.startsWith("09") || mobileNumber.startsWith("+84");
    }

    @AssertTrue(message = "Số điện thoại chỉ được chứa chữ số")
    public boolean isPhoneNumeric() {
        if (mobileNumber == null) return true;
        return mobileNumber.matches("^[0-9+]+$");
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof User)) return false;
        User user = (User) o;
        return userId == user.userId;
    }

    @Override
    public int hashCode() {
        return Objects.hash(userId);
    }
}
