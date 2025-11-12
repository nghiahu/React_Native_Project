package org.example.backend.model.dto.response;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class CommentResponse {
    private Long id;
    private UserResponse user;
    private String content;
    private Long postId;
    private CommentResponse parent;
    private List<CommentResponse> replies;
    private Long likesCount;
    private boolean isLiked;
    private LocalDateTime createdAt;
}

