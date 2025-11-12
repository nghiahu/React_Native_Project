package org.example.backend.model.dto.request;

import lombok.Data;

@Data
public class CreateCommentRequest {
    private Long postId;
    private String content;
    private Long parentId;
}

