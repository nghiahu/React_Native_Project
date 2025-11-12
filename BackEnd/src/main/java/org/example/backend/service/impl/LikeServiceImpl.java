package org.example.backend.service.impl;

import org.example.backend.model.entity.Likes;
import org.example.backend.model.entity.Post;
import org.example.backend.model.entity.User;
import org.example.backend.repository.LikesRepository;
import org.example.backend.repository.PostRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.LikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class LikeServiceImpl implements LikeService {

    @Autowired
    private LikesRepository likesRepository;

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void toggleLike(Authentication authentication, Long postId) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        likesRepository.findByPostAndUser(post, user)
                .ifPresentOrElse(
                        like -> likesRepository.delete(like), // Unlike
                        () -> { // Like
                            Likes like = new Likes();
                            like.setPost(post);
                            like.setUser(user);
                            likesRepository.save(like);
                        }
                );
    }

    @Override
    public boolean isLiked(Authentication authentication, Long postId) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        return likesRepository.existsByPostAndUser(post, user);
    }

    @Override
    public Long getLikeCount(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        return likesRepository.countByPost(post);
    }
}

