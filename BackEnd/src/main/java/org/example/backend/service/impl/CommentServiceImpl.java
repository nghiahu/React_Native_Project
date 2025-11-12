package org.example.backend.service.impl;

import org.example.backend.model.dto.request.CreateCommentRequest;
import org.example.backend.model.dto.response.CommentResponse;
import org.example.backend.model.dto.response.UserResponse;
import org.example.backend.model.entity.Comments;
import org.example.backend.model.entity.Post;
import org.example.backend.model.entity.User;
import org.example.backend.repository.CommentsRepository;
import org.example.backend.repository.PostRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.repository.CommentLikesRepository;
import org.example.backend.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommentServiceImpl implements CommentService {

    @Autowired
    private CommentsRepository commentsRepository;

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CommentLikesRepository commentLikesRepository;

    @Override
    public CommentResponse createComment(Authentication authentication, CreateCommentRequest request) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = postRepository.findById(request.getPostId())
                .orElseThrow(() -> new RuntimeException("Post not found"));

        Comments comment = new Comments();
        comment.setUser(user);
        comment.setPost(post);
        comment.setContent(request.getContent());

        if (request.getParentId() != null) {
            Comments parent = commentsRepository.findById(request.getParentId())
                    .orElseThrow(() -> new RuntimeException("Parent comment not found"));
            comment.setParent(parent);
        }

        Comments saved = commentsRepository.save(comment);
        return mapToCommentResponse(saved, user);
    }

    @Override
    public List<CommentResponse> getCommentsByPost(Long postId, Authentication authentication) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        final User currentUser;
        if (authentication != null) {
            String username = authentication.getName();
            currentUser = userRepository.findByAccount_Username(username).orElse(null);
        } else {
            currentUser = null;
        }

        List<Comments> topLevelComments = commentsRepository.findTopLevelCommentsByPost(post);
        return topLevelComments.stream()
                .map(comment -> mapToCommentResponseWithReplies(comment, currentUser))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteComment(Long commentId, Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Comments comment = commentsRepository.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found"));

        if (!comment.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You can only delete your own comments");
        }

        commentsRepository.delete(comment);
    }

    private CommentResponse mapToCommentResponse(Comments comment, User currentUser) {
        CommentResponse response = new CommentResponse();
        response.setId(comment.getId());
        response.setUser(mapToUserResponse(comment.getUser()));
        response.setContent(comment.getContent());
        response.setPostId(comment.getPost().getId());
        response.setCreatedAt(comment.getCreatedAt());

        if (comment.getParent() != null) {
            response.setParent(mapToCommentResponse(comment.getParent(), currentUser));
        }

        // Count likes
        Long likesCount = commentLikesRepository.countByComment(comment);
        response.setLikesCount(likesCount);

        // Check if current user liked
        if (currentUser != null) {
            boolean isLiked = commentLikesRepository.existsByCommentAndUser(comment, currentUser);
            response.setLiked(isLiked);
        } else {
            response.setLiked(false);
        }

        return response;
    }

    private CommentResponse mapToCommentResponseWithReplies(Comments comment, User currentUser) {
        CommentResponse response = mapToCommentResponse(comment, currentUser);

        // Load replies
        List<Comments> replies = commentsRepository.findRepliesByParent(comment);
        response.setReplies(replies.stream()
                .map(reply -> mapToCommentResponse(reply, currentUser))
                .collect(Collectors.toList()));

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

