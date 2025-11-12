package org.example.backend.controller;

import org.example.backend.model.dto.request.CreatePostRequest;
import org.example.backend.model.dto.response.PostResponse;
import org.example.backend.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/posts")
public class
PostController {
    @Autowired
    private PostService postService;

    @PostMapping
    public ResponseEntity<PostResponse> createPost(@RequestBody CreatePostRequest request) {
        return ResponseEntity.ok(postService.createPost(request));
    }

    @GetMapping
    public ResponseEntity<List<PostResponse>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @GetMapping("/{postId}")
    public ResponseEntity<PostResponse> getPostById(@PathVariable Long postId) {
        return ResponseEntity.ok(postService.getPostById(postId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PostResponse>> getPostsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(postService.getPostsByUser(userId));
    }

    @DeleteMapping("/{postId}")
    public ResponseEntity<String> deletePost(@PathVariable Long postId) {
        postService.deletePost(postId);
        return ResponseEntity.ok("Deleted successfully");
    }

    @GetMapping("/count/{userId}")
    public ResponseEntity<Long> countPostByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(postService.countPostByUser(userId));
    }

    @GetMapping("/friends")
    public ResponseEntity<List<PostResponse>> getPostsFromFriends(org.springframework.security.core.Authentication authentication) {
        return ResponseEntity.ok(postService.getPostsFromFriends(authentication));
    }

    @PutMapping("/{postId}/type")
    public ResponseEntity<PostResponse> updatePostType(
            @PathVariable Long postId,
            @RequestParam org.example.backend.model.enums.PostType type,
            org.springframework.security.core.Authentication authentication) {
        return ResponseEntity.ok(postService.updatePostType(postId, type, authentication));
    }
}
