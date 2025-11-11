package org.example.backend.model.dto.request;

import lombok.Data;
import org.example.backend.model.enums.PostType;

import java.util.List;

@Data
public class UpdatePostRequest {
    private String caption;
    private String location;
    private PostType type;
    private List<MediaDto> media;
}