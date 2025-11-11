package org.example.backend.service;

import org.example.backend.model.dto.request.CreatePostRequest;
import org.example.backend.model.dto.request.UpdatePostRequest;
import org.example.backend.model.dto.response.PostResponse;

import java.util.List;

public interface PostService {
    PostResponse createPost(CreatePostRequest request);
    List<PostResponse> getAllPosts();
    PostResponse getPostById(Long postId);
    List<PostResponse> getPostsByUser(Long userId);
    void deletePost(Long postId);
    long countPostByUser(Long userId);
    PostResponse updatePost(Long postId, UpdatePostRequest request);
}
