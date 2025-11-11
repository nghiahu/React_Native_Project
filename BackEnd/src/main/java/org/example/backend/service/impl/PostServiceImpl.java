package org.example.backend.service.impl;
import org.example.backend.model.dto.request.CreatePostRequest;
import org.example.backend.model.dto.request.UpdatePostRequest;
import org.example.backend.model.dto.response.PostResponse;
import org.example.backend.model.entity.Post;
import org.example.backend.model.entity.PostMedia;
import org.example.backend.model.entity.User;
import org.example.backend.repository.PostRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.PostMapper;
import org.example.backend.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostServiceImpl implements PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public PostResponse createPost(CreatePostRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        Post post = new Post();
        post.setUser(user);
        post.setCaption(request.getCaption());
        post.setLocation(request.getLocation());
        post.setType(request.getType());

        request.getMedia().forEach(m -> {
            PostMedia media = new PostMedia();
            media.setMediaUrl(m.getMediaUrl());
            media.setMediaType(m.getMediaType());
            media.setPosition(m.getPosition());
            media.setPost(post);
            post.getMedia().add(media);
        });

        Post saved = postRepository.save(post);
        return PostMapper.toPostResponse(saved);
    }

    @Override
    public List<PostResponse> getAllPosts() {
        return postRepository
                .findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .map(PostMapper::toPostResponse)
                .toList();
    }

    @Override
    public PostResponse getPostById(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        return PostMapper.toPostResponse(post);
    }

    @Override
    public List<PostResponse> getPostsByUser(Long userId) {
        return postRepository.findByUserId(userId)
                .stream()
                .map(PostMapper::toPostResponse)
                .toList();
    }

    @Override
    public void deletePost(Long postId) {
        if (!postRepository.existsById(postId)) {
            throw new RuntimeException("Post not found");
        }
        postRepository.deleteById(postId);
    }

    @Override
    public long countPostByUser(Long userId) {
        return postRepository.countByUserId(userId);
    }

    @Override
    public PostResponse updatePost(Long postId, UpdatePostRequest request) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (request.getCaption() != null) post.setCaption(request.getCaption());
        if (request.getLocation() != null) post.setLocation(request.getLocation());
        if (request.getType() != null) post.setType(request.getType());

        // update media
        if (request.getMedia() != null) {
            post.getMedia().clear(); // remove old media

            request.getMedia().forEach(m -> {
                PostMedia media = new PostMedia();
                media.setMediaUrl(m.getMediaUrl());
                media.setMediaType(m.getMediaType());
                media.setPosition(m.getPosition());
                media.setPost(post);
                post.getMedia().add(media);
            });
        }

        Post updated = postRepository.save(post);
        return PostMapper.toPostResponse(updated);
    }
}
