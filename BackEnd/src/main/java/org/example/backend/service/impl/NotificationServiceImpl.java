package org.example.backend.service.impl;

import org.example.backend.model.dto.response.CommentResponse;
import org.example.backend.model.dto.response.NotificationResponse;
import org.example.backend.model.dto.response.PostResponse;
import org.example.backend.model.dto.response.UserResponse;
import org.example.backend.model.entity.Notifications;
import org.example.backend.model.entity.User;
import org.example.backend.repository.NotificationsRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.NotificationService;
import org.example.backend.service.PostMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationsRepository notificationsRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<NotificationResponse> getNotifications(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Notifications> notifications = notificationsRepository.findByUserOrderByCreatedAtDesc(user);
        return notifications.stream()
                .map(this::mapToNotificationResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationResponse> getUnreadNotifications(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Notifications> notifications = notificationsRepository.findByUserAndIsReadFalseOrderByCreatedAtDesc(user);
        return notifications.stream()
                .map(this::mapToNotificationResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void markAsRead(Authentication authentication, Long notificationId) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Notifications notification = notificationsRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        if (notification.getUser().getId().equals(user.getId())) {
            notification.setIsRead(Boolean.TRUE);
            notificationsRepository.save(notification);
        }
    }

    @Override
    public void markAllAsRead(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Notifications> notifications = notificationsRepository.findByUserAndIsReadFalseOrderByCreatedAtDesc(user);
        notifications.forEach(n -> n.setIsRead(Boolean.TRUE));
        notificationsRepository.saveAll(notifications);
    }

    @Override
    public Long getUnreadCount(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return notificationsRepository.countUnreadNotifications(user);
    }

    private NotificationResponse mapToNotificationResponse(Notifications notification) {
        NotificationResponse response = new NotificationResponse();
        response.setId(notification.getId());
        response.setActor(mapToUserResponse(notification.getActor()));
        response.setType(notification.getType());
        response.setRead(notification.getIsRead());
        response.setCreatedAt(notification.getCreatedAt());

        if (notification.getPost() != null) {
            response.setPost(PostMapper.toPostResponse(notification.getPost()));
        }

        return response;
    }

    private UserResponse mapToUserResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setUsername(user.getAccount().getUsername());
        response.setFullName(user.getFullName());
        response.setAvatarUrl(user.getAvatarUrl());
        return response;
    }
}

