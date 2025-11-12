package org.example.backend.service;

import org.example.backend.model.dto.request.MessageReactionRequest;
import org.example.backend.model.dto.request.SendMessageRequest;
import org.example.backend.model.dto.response.ConversationResponse;
import org.example.backend.model.dto.response.MessageResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface MessageService {
    MessageResponse sendMessage(Authentication authentication, SendMessageRequest request);
    List<MessageResponse> getConversation(Authentication authentication, Long userId);
    List<ConversationResponse> getConversations(Authentication authentication);
    MessageResponse addReaction(Authentication authentication, MessageReactionRequest request);
    void removeReaction(Authentication authentication, Long messageId);
    void markAsRead(Authentication authentication, Long messageId);
    Long getUnreadCount(Authentication authentication);
}

