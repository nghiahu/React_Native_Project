package org.example.backend.model.dto.response;

import lombok.Data;

@Data
public class SearchUserResponse {
    private Long id;
    private String username;
    private String fullname;
    private String avatarUrl;
}
