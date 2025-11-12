package org.example.backend.controller;

import org.example.backend.model.dto.request.CreateCommentRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.CommentResponse;
import org.example.backend.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/comments")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @PostMapping
    public ResponseEntity<ApiResponse<CommentResponse>> createComment(
            @RequestBody CreateCommentRequest request,
            Authentication authentication) {
        CommentResponse response = commentService.createComment(authentication, request);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Comment created successfully", response, null, LocalDateTime.now()),
                HttpStatus.CREATED);
    }

    @GetMapping("/post/{postId}")
    public ResponseEntity<ApiResponse<List<CommentResponse>>> getCommentsByPost(
            @PathVariable Long postId,
            Authentication authentication) {
        List<CommentResponse> comments = commentService.getCommentsByPost(postId, authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Get comments successfully", comments, null, LocalDateTime.now()),
                HttpStatus.OK);
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<ApiResponse<String>> deleteComment(
            @PathVariable Long commentId,
            Authentication authentication) {
        commentService.deleteComment(commentId, authentication);
        return new ResponseEntity<>(
                new ApiResponse<>(true, "Comment deleted successfully", "Comment deleted", null, LocalDateTime.now()),
                HttpStatus.OK);
    }
}

