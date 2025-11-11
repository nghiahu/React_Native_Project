package org.example.backend.service;

import org.example.backend.model.dto.response.PostMediaResponse;
import org.example.backend.model.dto.response.PostResponse;
import org.example.backend.model.dto.response.UserResponse;
import org.example.backend.model.entity.Post;

import java.util.stream.Collectors;

public class PostMapper {

    public static PostResponse toPostResponse(Post post) {
        PostResponse dto = new PostResponse();
        dto.setId(post.getId());
        dto.setCaption(post.getCaption());
        dto.setLocation(post.getLocation());
        dto.setType(post.getType().name());
        dto.setCreatedAt(post.getCreatedAt());

        UserResponse userDto = new UserResponse();
        userDto.setId(post.getUser().getId());
        userDto.setUsername(post.getUser().getAccount().getUsername());
        userDto.setFullName(post.getUser().getFullName());
        userDto.setAvatarUrl(post.getUser().getAvatarUrl());
        dto.setUser(userDto);

        dto.setMedia(
            post.getMedia()
                .stream()
                .map(media -> {
                    PostMediaResponse m = new PostMediaResponse();
                    m.setId(media.getId());
                    m.setMediaUrl(media.getMediaUrl());
                    m.setMediaType(media.getMediaType());
                    m.setPosition(media.getPosition());
                    return m;
                })
                .collect(Collectors.toList())
        );

        return dto;
    }
}