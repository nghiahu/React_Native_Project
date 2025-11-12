package org.example.backend.controller;

import jakarta.validation.Valid;
import org.example.backend.model.dto.request.LoginRequest;
import org.example.backend.model.dto.request.RefreshTokenRequest;
import org.example.backend.model.dto.request.RegisterRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.LoginResponse;
import org.example.backend.model.dto.response.RefreshTokenResponse;
import org.example.backend.service.impl.AuthServicerImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("api/v1/auth")
public class AuthController {

    @Autowired
    private AuthServicerImpl  authServicer;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(@Valid @RequestBody RegisterRequest registerRequest) {
        return new ResponseEntity<>(authServicer.register(registerRequest), HttpStatus.CREATED);
    }


    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        return new ResponseEntity<>(authServicer.login(loginRequest), HttpStatus.OK);
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<RefreshTokenResponse> refreshToken(@RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(authServicer.refreshToken(request.getRefreshToken()));
    }

    @GetMapping("/check/email")
    public ResponseEntity<ApiResponse<Boolean>> checkEmail(
            @RequestParam Boolean isUpdate,
            @RequestParam String email
    ) {
        Boolean available = authServicer.checkEmail(isUpdate, email);
        return ResponseEntity.ok(
                new ApiResponse<>(true, "check_email", available, null, LocalDateTime.now())
        );
    }

    @GetMapping("/check/username")
    public ResponseEntity<ApiResponse<Boolean>> checkUsername(
            @RequestParam Boolean isUpdate,
            @RequestParam String username
    ) {
        Boolean available = authServicer.checkUsername(isUpdate, username);
        return ResponseEntity.ok(
                new ApiResponse<>(true, "check_username", available, null, LocalDateTime.now())
        );
    }

    @GetMapping("/check/phone")
    public ResponseEntity<ApiResponse<Boolean>> checkPhone(
            @RequestParam Boolean isUpdate,
            @RequestParam String phone
    ) {
        Boolean available = authServicer.checkPhone(isUpdate, phone);
        return ResponseEntity.ok(
                new ApiResponse<>(true, "check_phone", available, null, LocalDateTime.now())
        );
    }
}
