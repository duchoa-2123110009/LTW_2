package com.duchoa.example05;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.duchoa.example05.config.AppConstants;
import com.duchoa.example05.entity.BookingCart;
import com.duchoa.example05.entity.Role;
import com.duchoa.example05.entity.User;
import com.duchoa.example05.repository.BookingCartRepo;
import com.duchoa.example05.repository.RoleRepo;
import com.duchoa.example05.repository.UserRepo;

import io.swagger.v3.oas.annotations.enums.SecuritySchemeIn;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityScheme;

@SpringBootApplication
@SecurityScheme(name = "Workshop Booking Application", scheme = "bearer", type = SecuritySchemeType.HTTP, in = SecuritySchemeIn.HEADER)
public class Example05Application implements CommandLineRunner {

	@Autowired
	private RoleRepo roleRepo;

	@Autowired
	private UserRepo userRepo;

	@Autowired
	private BookingCartRepo cartRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;

	public static void main(String[] args) {
		SpringApplication.run(Example05Application.class, args);
	}

	@Override
	public void run(String... args) throws Exception {
		try {
			Role adminRole = new Role();
			adminRole.setRoleId(AppConstants.ADMIN_ID);
			adminRole.setRoleName("ADMIN");

			Role userRole = new Role();
			userRole.setRoleId(AppConstants.USER_ID);
			userRole.setRoleName("USER");

			List<Role> roles = List.of(adminRole, userRole);

			List<Role> savedRoles = roleRepo.saveAll(roles);

			savedRoles.forEach(System.out::println);
			System.out.println(Arrays.toString(AppConstants.PUBLIC_URLS));

			if (userRepo.findByEmail("admin@email.com").isEmpty()) {
				User adminUser = new User();
				adminUser.setFirstName("Admin");
				adminUser.setLastName("Admin");
				adminUser.setEmail("admin@email.com");
				adminUser.setPassword(passwordEncoder.encode("admin"));
				adminUser.setMobileNumber("0912345678");
				adminUser.getRoles().add(adminRole);

				BookingCart cart = new BookingCart();
				cart.setUser(adminUser);
				cart.setTotalPrice(0.0);
				adminUser.setBookingCart(cart);

				userRepo.save(adminUser);
				System.out.println("✅ Admin user created: admin@email.com / admin");
			} else {
				System.out.println("ℹ️ Admin user already exists, skipping seed");
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
}
