package com.duchoa.example05.payloads;

import java.util.HashSet;
import java.util.Set;

import com.duchoa.example05.entity.Role;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {

    private Long userId;

    @NotBlank(message = "Tên không được để trống")
    @Size(min = 2, max = 20, message = "Tên phải từ 2 đến 20 ký tự")
    private String firstName;

    @NotBlank(message = "Họ không được để trống")
    @Size(min = 2, max = 20, message = "Họ phải từ 2 đến 20 ký tự")
    private String lastName;

    @NotBlank(message = "Số điện thoại không được để trống")
    private String mobileNumber;

    @NotBlank(message = "Email không được để trống")
    @Email(message = "Email không đúng định dạng")
    private String email;

    @NotBlank(message = "Mật khẩu không được để trống")
    @Size(min = 6, message = "Mật khẩu phải có ít nhất 6 ký tự")
    private String password;

    private String roleName;
    private Set<Role> roles = new HashSet<>();
    private AddressDTO address;
    private BookingCartDTO cart;
}
