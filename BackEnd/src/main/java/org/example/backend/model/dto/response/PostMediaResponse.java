package org.example.backend.model.dto.response;

import lombok.Data;
import org.example.backend.model.enums.MediaType;

@Data
public class PostMediaResponse {
    private Long id;
    private String mediaUrl;
    private MediaType mediaType;
    private Integer position;
}