package org.example.backend.controller;

import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.service.LikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/likes")
public class LikeController {

    @Autowired
    private LikeService likeService;

    @PostMapping("/post/{postId}")
    public ResponseEntity<ApiResponse<String>> toggleLike(
            @PathVariable Long postId,
            Authentication authentication) {
        likeService.toggleLike(authentication, postId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Like toggled successfully", "Like toggled", null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/post/{postId}/check")
    public ResponseEntity<ApiResponse<Boolean>> isLiked(
            @PathVariable Long postId,
            Authentication authentication) {
        boolean isLiked = likeService.isLiked(authentication, postId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Check like successfully", isLiked, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @GetMapping("/post/{postId}/count")
    public ResponseEntity<ApiResponse<Long>> getLikeCount(@PathVariable Long postId) {
        Long count = likeService.getLikeCount(postId);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get like count successfully", count, null, LocalDateTime.now()),
                HttpStatus.OK);
    }
}

