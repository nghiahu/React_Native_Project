package org.example.backend.model.dto.response;

import lombok.Data;
import org.example.backend.model.enums.NotificationType;

import java.time.LocalDateTime;

@Data
public class NotificationResponse {
    private Long id;
    private UserResponse actor;
    private NotificationType type;
    private PostResponse post;
    private CommentResponse comment;
    private boolean isRead;
    private LocalDateTime createdAt;
}

