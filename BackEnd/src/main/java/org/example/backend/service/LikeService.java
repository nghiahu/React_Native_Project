package org.example.backend.service;

import org.springframework.security.core.Authentication;

public interface LikeService {
    void toggleLike(Authentication authentication, Long postId);
    boolean isLiked(Authentication authentication, Long postId);
    Long getLikeCount(Long postId);
}

