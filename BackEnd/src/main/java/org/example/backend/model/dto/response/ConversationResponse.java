package org.example.backend.model.dto.response;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ConversationResponse {
    private UserResponse user;
    private MessageResponse lastMessage;
    private Long unreadCount;
    private LocalDateTime lastMessageTime;
}

