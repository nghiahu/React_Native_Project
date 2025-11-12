package org.example.backend.model.dto.request;

import lombok.Data;

@Data
public class MessageReactionRequest {
    private Long messageId;
    private String emoji;
}

