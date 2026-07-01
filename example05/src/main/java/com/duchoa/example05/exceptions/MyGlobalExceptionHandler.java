package com.duchoa.example05.exceptions;

import java.util.HashMap;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingPathVariableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.duchoa.example05.payloads.ApiResponse;

import jakarta.validation.ConstraintViolationException;

@RestControllerAdvice
public class MyGlobalExceptionHandler {

    // =====================================================
    // 1. KHÔNG TÌM THẤY RESOURCE
    // =====================================================
    @ExceptionHandler(ResourceNofFoundException.class)
    public ResponseEntity<ApiResponse> handleResourceNotFound(
            ResourceNofFoundException e) {

        return new ResponseEntity<>(
                new ApiResponse(e.getMessage(), false),
                HttpStatus.NOT_FOUND
        );
    }

    // =====================================================
    // 2. LỖI NGHIỆP VỤ
    // =====================================================
    @ExceptionHandler(APIException.class)
    public ResponseEntity<ApiResponse> handleApiException(APIException e) {

        return new ResponseEntity<>(
                new ApiResponse(e.getMessage(), false),
                HttpStatus.BAD_REQUEST
        );
    }

    // =====================================================
    // 3. VALIDATION BODY (@Valid)
    //    → Thiếu email
    //    → Thiếu password
    //    → Sai định dạng
    // =====================================================
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationErrors(
            MethodArgumentNotValidException e) {

        Map<String, String> errors = new HashMap<>();

        e.getBindingResult().getAllErrors().forEach(error -> {
            FieldError fieldError = (FieldError) error;
            errors.put(
                    fieldError.getField(),
                    fieldError.getDefaultMessage()
            );
        });

        /*
         * {
         *   "email": "Vui lòng nhập email",
         *   "password": "Vui lòng nhập mật khẩu"
         * }
         */
        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

    // =====================================================
    // 4. BODY RỖNG / KHÔNG GỬI BODY
    // =====================================================
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> handleHttpMessageNotReadable(
            HttpMessageNotReadableException e) {

        Map<String, String> res = new HashMap<>();
        res.put("error", "Dữ liệu gửi lên không đúng định dạng");

        return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
    }

    // =====================================================
    // 5. VALIDATION PARAM / PATH
    // =====================================================
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<Map<String, String>> handleConstraintViolation(
            ConstraintViolationException e) {

        Map<String, String> errors = new HashMap<>();

        e.getConstraintViolations().forEach(v -> {
            errors.put(
                    v.getPropertyPath().toString(),
                    v.getMessage()
            );
        });

        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

    // =====================================================
    // 6. AUTHENTICATION (LOGIN)
    // =====================================================
    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<Map<String, String>> handleAuthenticationException(
            AuthenticationException e) {

        Map<String, String> res = new HashMap<>();

        if (e instanceof BadCredentialsException) {
            res.put("error", "Email hoặc mật khẩu không đúng");
        } else {
            res.put("error", "Lỗi xác thực đăng nhập");
        }

        return new ResponseEntity<>(res, HttpStatus.UNAUTHORIZED);
    }

    // =====================================================
    // 7. THIẾU PATH VARIABLE
    // =====================================================
    @ExceptionHandler(MissingPathVariableException.class)
    public ResponseEntity<ApiResponse> handleMissingPathVariable(
            MissingPathVariableException e) {

        return new ResponseEntity<>(
                new ApiResponse(e.getMessage(), false),
                HttpStatus.BAD_REQUEST
        );
    }

    // =====================================================
    // 8. DATABASE (TRÙNG, VI PHẠM CONSTRAINT)
    // =====================================================
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiResponse> handleDataIntegrityViolation(
            DataIntegrityViolationException e) {

        return new ResponseEntity<>(
                new ApiResponse(
                        "Dữ liệu không hợp lệ hoặc đã tồn tại trong hệ thống",
                        false
                ),
                HttpStatus.BAD_REQUEST
        );
    }
}
