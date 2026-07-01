package com.duchoa.example05.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.ExternalDocumentation;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;

@Configuration
public class SwaggerConfig {

        @Bean
        public OpenAPI springShopOpenAPI() {
                return new OpenAPI().info(new Info()
                                .title("Workshop Pottery Booking Application")
                                .description("Backend APIs for Workshop Pottery Booking Application")
                                .version("v1.0.0")
                                .contact(
                                                new Contact()
                                                                .name("Luu Duc Hoa")
                                                                .url("duchoa.wordpress.com")
                                                                .email("duchoa@gmail.com"))
                                .license(new License().name("License").url("/")))
                                .externalDocs(new ExternalDocumentation().description("Workshop Pottery Booking App Documentation")
                                                .url("http://localhost:8080/swagger-ui/index.html"));
        }

}
