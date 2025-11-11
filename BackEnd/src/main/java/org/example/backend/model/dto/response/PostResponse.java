package org.example.backend.model.dto.response;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class PostResponse {
    private Long id;
    private UserResponse user;
    private String caption;
    private String location;
    private List<PostMediaResponse> media;
    private String type;
    private LocalDateTime createdAt;
}
