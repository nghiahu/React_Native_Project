package org.example.backend.controller;

import org.example.backend.model.dto.request.MessageReactionRequest;
import org.example.backend.model.dto.request.SendMessageRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.ConversationResponse;
import org.example.backend.model.dto.response.MessageResponse;
import org.example.backend.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/messages")
public class MessageController {

    @Autowired
    private MessageService messageService;

    @PostMapping
    public ResponseEntity<ApiResponse<MessageResponse>> sendMessage(
            @RequestBody SendMessageRequest request,
            Authentication authentication) {
        MessageResponse response = messageService.sendMessage(authentication, request);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Message sent successfully", response, null, LocalDateTime.now()),
                HttpStatus.CREATED);
    }

    @GetMapping("/conversation/{userId}")
    public ResponseEntity<ApiResponse<List<MessageResponse>>> getConversation(
            @PathVariable Long userId,
            Authentication authentication) {
        List<MessageResponse> messages = messageService.getConversation(authentication, userId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get conversation successfully", messages, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/conversations")
    public ResponseEntity<ApiResponse<List<ConversationResponse>>> getConversations(
            Authentication authentication) {
        List<ConversationResponse> conversations = messageService.getConversations(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get conversations successfully", conversations, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @PostMapping("/reaction")
    public ResponseEntity<ApiResponse<MessageResponse>> addReaction(
            @RequestBody MessageReactionRequest request,
            Authentication authentication) {
        MessageResponse response = messageService.addReaction(authentication, request);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Reaction added successfully", response, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @DeleteMapping("/reaction/{messageId}")
    public ResponseEntity<ApiResponse<String>> removeReaction(
            @PathVariable Long messageId,
            Authentication authentication) {
        messageService.removeReaction(authentication, messageId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Reaction removed successfully", "Reaction removed", null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @PutMapping("/read/{messageId}")
    public ResponseEntity<ApiResponse<String>> markAsRead(
            @PathVariable Long messageId,
            Authentication authentication) {
        messageService.markAsRead(authentication, messageId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Message marked as read", "Message read", null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Long>> getUnreadCount(Authentication authentication) {
        Long count = messageService.getUnreadCount(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get unread count successfully", count, null, LocalDateTime.now()),
                HttpStatus.OK);
    }
}

