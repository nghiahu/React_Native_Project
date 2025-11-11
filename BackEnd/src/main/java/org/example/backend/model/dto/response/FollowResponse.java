package org.example.backend.model.dto.response;

import lombok.Data;

@Data
public class FollowResponse {
    Long followId;
    Long userId;
    String username;
    String fullName;
    String avatarUrl;
}
