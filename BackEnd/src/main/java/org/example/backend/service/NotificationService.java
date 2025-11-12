package org.example.backend.service;

import org.example.backend.model.dto.response.NotificationResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface NotificationService {
    List<NotificationResponse> getNotifications(Authentication authentication);
    List<NotificationResponse> getUnreadNotifications(Authentication authentication);
    void markAsRead(Authentication authentication, Long notificationId);
    void markAllAsRead(Authentication authentication);
    Long getUnreadCount(Authentication authentication);
}

