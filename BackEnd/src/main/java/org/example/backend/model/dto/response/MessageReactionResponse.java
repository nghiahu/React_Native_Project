package org.example.backend.model.dto.response;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class MessageReactionResponse {
    private Long id;
    private UserResponse user;
    private String emoji;
    private LocalDateTime createdAt;
}

