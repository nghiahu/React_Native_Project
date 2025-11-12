package org.example.backend.service.impl;
import java.util.List;
import java.util.stream.Collectors;

import org.example.backend.model.dto.request.CreatePostRequest;
import org.example.backend.model.dto.request.UpdatePostRequest;
import org.example.backend.model.dto.response.PostResponse;
import org.example.backend.model.entity.Post;
import org.example.backend.model.entity.PostMedia;
import org.example.backend.model.entity.User;
import org.example.backend.model.enums.PostType;
import org.example.backend.model.enums.StatusFollow;
import org.example.backend.repository.BlockedUserRepository;
import org.example.backend.repository.FollowRepository;
import org.example.backend.repository.PostRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.PostMapper;
import org.example.backend.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class PostServiceImpl implements PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FollowRepository followRepository;

    @Autowired
    private BlockedUserRepository blockedUserRepository;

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

    @Override
    public List<PostResponse> getPostsFromFriends(Authentication authentication) {
        String username = authentication.getName();
        User currentUser = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Users current user is following (accepted)
        List<User> followingUsers = followRepository.findByFollowerAndStatus(currentUser, StatusFollow.ACCEPTED)
                .stream()
                .map(f -> f.getFollowing())
                .collect(Collectors.toList());

        return postRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .filter(post -> {
                    // Always allow own posts
                    if (post.getUser().getId().equals(currentUser.getId())) {
                        return true;
                    }
                    // Allow PUBLIC posts from anyone
                    if (post.getType() == PostType.PUBLIC) {
                        return true;
                    }
                    // Allow FRIENDS posts only if user follows the author
                    if (post.getType() == PostType.FRIENDS && followingUsers.contains(post.getUser())) {
                        return true;
                    }
                    // PRIVATE posts are not visible unless it's own (handled above)
                    return false;
                })
                .map(PostMapper::toPostResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PostResponse updatePostType(Long postId, PostType type, Authentication authentication) {
        String username = authentication.getName();
        User currentUser = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!post.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You can only update your own posts");
        }

        post.setType(type);
        Post updated = postRepository.save(post);
        return PostMapper.toPostResponse(updated);
    }
}
