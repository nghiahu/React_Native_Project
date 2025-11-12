package org.example.backend.service;

import org.example.backend.model.dto.request.CreateCommentRequest;
import org.example.backend.model.dto.response.CommentResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface CommentService {
    CommentResponse createComment(Authentication authentication, CreateCommentRequest request);
    List<CommentResponse> getCommentsByPost(Long postId, Authentication authentication);
    void deleteComment(Long commentId, Authentication authentication);
}

