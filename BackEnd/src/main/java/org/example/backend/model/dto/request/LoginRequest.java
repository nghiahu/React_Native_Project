package org.example.backend.model.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {
    @NotBlank(message = "Thông tin đăng nhập không được để trống")
    private String login;
    @NotBlank(message = "Mật khẩu không được để trống")
    private String password;
}
