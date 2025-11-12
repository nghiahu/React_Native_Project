package org.example.backend.model.dto.response;

import lombok.Data;
import org.example.backend.model.enums.MediaType;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class MessageResponse {
    private Long id;
    private UserResponse sender;
    private UserResponse receiver;
    private String content;
    private String mediaUrl;
    private MediaType mediaType;
    private MessageResponse replyTo;
    private boolean isRead;
    private LocalDateTime createdAt;
    private List<MessageReactionResponse> reactions;
}

