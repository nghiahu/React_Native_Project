package org.example.backend.repository;

import lombok.Data;

@Data
public class SearchUserResponse {
    private String username;
    private String fullname;
    private String avatarUrl;
}
