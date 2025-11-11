package org.example.backend.service.impl;

import org.example.backend.model.dto.response.SearchUserResponse;
import org.example.backend.model.entity.User;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<SearchUserResponse> searchUserByName(String keyword) {
        String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();

        List<User> users = userRepository.searchByUsernameOrFullNameExcludeSelf(keyword, currentUsername);
        return users.stream().map(user -> {
            SearchUserResponse dto = new SearchUserResponse();
            dto.setId(user.getId());
            dto.setUsername(user.getAccount().getUsername());
            dto.setFullname(user.getFullName());
            dto.setAvatarUrl(user.getAvatarUrl());
            return dto;
        }).collect(Collectors.toList());
    }
}
