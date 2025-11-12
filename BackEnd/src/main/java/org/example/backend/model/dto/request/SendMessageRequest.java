package org.example.backend.model.dto.request;

import lombok.Data;
import org.example.backend.model.enums.MediaType;

@Data
public class SendMessageRequest {
    private Long receiverId;
    private String content;
    private String mediaUrl;
    private MediaType mediaType;
    private Long replyToId;
}

