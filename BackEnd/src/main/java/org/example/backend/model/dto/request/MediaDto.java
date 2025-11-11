package org.example.backend.model.dto.request;

import lombok.Data;
import org.example.backend.model.enums.MediaType;

@Data
public class MediaDto {
    private String mediaUrl;
    private MediaType mediaType;
    private int position;
}
