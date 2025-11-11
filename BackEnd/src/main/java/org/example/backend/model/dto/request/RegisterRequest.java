package org.example.backend.model.dto.request;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String email;

    private String phone;

    @NotBlank(message = "Password không được để trống")
    @Size(min = 8, message = "Password phải có ít nhất 8 ký tự")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]+$",
            message = "Password phải chứa chữ hoa, chữ thường, số và ký tự đặc biệt"
    )
    private String password;

    @NotBlank(message = "Full name không được để trống")
    private String fullName;

    @NotBlank(message = "Ngày sinh không được để trống")
    private String dateOfBirth;

    @NotBlank(message = "Username không được để trống")
    private String userName;

    private String avatar;

    @AssertTrue(message = "Email hoặc Phone không được để trống")
    public boolean hasEmailOrPhone() {
        return (email != null && !email.isBlank()) ||
                (phone != null && !phone.isBlank());
    }

    @AssertTrue(message = "Email không đúng định dạng")
    public boolean isEmailValid() {
        if (email == null || email.isBlank()) return true;
        return email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
    }

    @AssertTrue(message = "Số điện thoại không đúng định dạng")
    public boolean isPhoneValid() {
        if (phone == null || phone.isBlank()) return true;
        return phone.matches("^(0|\\+84)[0-9]{9}$");
    }
}