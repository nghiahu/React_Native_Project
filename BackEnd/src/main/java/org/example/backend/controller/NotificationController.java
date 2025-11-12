package org.example.backend.controller;

import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.NotificationResponse;
import org.example.backend.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getNotifications(
            Authentication authentication) {
        List<NotificationResponse> notifications = notificationService.getNotifications(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get notifications successfully", notifications, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/unread")
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getUnreadNotifications(
            Authentication authentication) {
        List<NotificationResponse> notifications = notificationService.getUnreadNotifications(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get unread notifications successfully", notifications, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @PutMapping("/{notificationId}/read")
    public ResponseEntity<ApiResponse<String>> markAsRead(
            @PathVariable Long notificationId,
            Authentication authentication) {
        notificationService.markAsRead(authentication, notificationId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Notification marked as read", "Notification read", null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @PutMapping("/read-all")
    public ResponseEntity<ApiResponse<String>> markAllAsRead(Authentication authentication) {
        notificationService.markAllAsRead(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "All notifications marked as read", "All read", null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Long>> getUnreadCount(Authentication authentication) {
        Long count = notificationService.getUnreadCount(authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get unread count successfully", count, null, LocalDateTime.now()),
                HttpStatus.OK);
    }
}

