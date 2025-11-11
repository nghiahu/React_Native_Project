package org.example.backend.model.dto.request;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String fullName;
    private String username;
    private String bio;
    private String website;
    private Boolean gender;
    private String avatarUrl;
    private String email;
    private String phone;
}