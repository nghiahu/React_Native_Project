package org.example.backend.model.dto.response;

import lombok.Data;
import org.example.backend.model.enums.TypeUser;

@Data
public class UserProfileResponse {
    private Long id;
    private String fullName;
    private String username;
    private String avatarUrl;
    private String bio;
    private String website;
    private Boolean gender;
    private String email;
    private String phone;
    private TypeUser typeUser;
}
