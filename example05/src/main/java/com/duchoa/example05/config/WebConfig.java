package com.duchoa.example05.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    /**
     * ✅ Cho phép React frontend gọi API mà không bị chặn CORS
     */
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {

            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins(
                                "http://localhost:3000", // React (CRA)
                                "http://localhost:5173", // Vite
                                "http://localhost:5174")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }

            /**
             * ✅ Cho phép Spring Boot phục vụ ảnh từ ổ D:\BaiTapJava\Send\example05
             * copy\images
             * → Khi React gọi http://localhost:8080/api/public/images/abc.png
             * Spring Boot sẽ lấy ảnh từ thư mục này trả về.
             */
            @Override
            public void addResourceHandlers(ResourceHandlerRegistry registry) {
                registry.addResourceHandler("/api/public/images/**")
                        .addResourceLocations("file:D:/nguyenthiduchoa-java/Thi/example05/images/");
            }
        };
    }
}
