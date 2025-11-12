package org.example.backend.service;

import org.example.backend.model.dto.request.LoginRequest;
import org.example.backend.model.dto.request.RegisterRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.LoginResponse;
import org.example.backend.model.dto.response.RefreshTokenResponse;

public interface AuthService {
    ApiResponse register(RegisterRequest registerRequest);
    LoginResponse login(LoginRequest loginRequest);
    RefreshTokenResponse refreshToken(String refreshToken);

    Boolean checkEmail(Boolean isUpdate,String email);
    Boolean checkUsername(Boolean isUpdate,String username);
    Boolean checkPhone(Boolean isUpdate,String phone);
}
