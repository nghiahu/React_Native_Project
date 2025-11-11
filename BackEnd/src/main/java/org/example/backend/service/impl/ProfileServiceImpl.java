package org.example.backend.service.impl;

import org.example.backend.model.dto.request.UpdateProfileRequest;
import org.example.backend.model.dto.response.UserProfileResponse;
import org.example.backend.model.entity.Account;
import org.example.backend.model.entity.User;
import org.example.backend.repository.AccountRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class ProfileServiceImpl implements ProfileService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public UserProfileResponse getUserProfile(Authentication authentication) {
        String username = authentication.getName();

        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserProfileResponse dto = new UserProfileResponse();
        dto.setId(user.getId());
        dto.setFullName(user.getFullName());
        dto.setUsername(user.getAccount().getUsername());
        dto.setAvatarUrl(user.getAvatarUrl());
        dto.setBio(user.getBio());
        dto.setWebsite(user.getWebsite());
        dto.setGender(user.getGender());
        dto.setEmail(user.getAccount().getEmail());
        dto.setPhone(user.getAccount().getPhone());
        dto.setTypeUser(user.getTypeUser());
        return dto;
    }

    public User updateProfile(Authentication authentication, UpdateProfileRequest request) {
        String username = authentication.getName();

        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account account = accountRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getFullName() != null) user.setFullName(request.getFullName());
        if (request.getBio() != null) user.setBio(request.getBio());
        if (request.getWebsite() != null) user.setWebsite(request.getWebsite());
        if (request.getGender() != null) user.setGender(request.getGender());
        if (request.getAvatarUrl() != null && !request.getAvatarUrl().isBlank())
            user.setAvatarUrl(request.getAvatarUrl());
        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            if(!account.getPhone().equals(request.getPhone()) && !accountRepository.existsAccountByPhone(request.getPhone())){
                account.setPhone(request.getPhone());
            }
        }

        if (request.getEmail() != null && !request.getEmail().isBlank()){
            if(!account.getEmail().equals(request.getEmail()) && !accountRepository.existsAccountByEmail(request.getEmail())){
                account.setEmail(request.getEmail());
            }
        }

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            if(!account.getUsername().equals(request.getUsername()) && !accountRepository.existsAccountByUsername(request.getUsername())){
                account.setUsername(request.getUsername());
            }
        }
        accountRepository.save(account);

        return userRepository.save(user);
    }

    @Override
    public UserProfileResponse getOtherProfile(Long userId) {
        User findUser = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        UserProfileResponse dto = new UserProfileResponse();
        dto.setId(findUser.getId());
        dto.setFullName(findUser.getFullName());
        dto.setUsername(findUser.getAccount().getUsername());
        dto.setAvatarUrl(findUser.getAvatarUrl());
        dto.setBio(findUser.getBio());
        dto.setWebsite(findUser.getWebsite());
        dto.setGender(findUser.getGender());
        dto.setEmail(findUser.getAccount().getEmail());
        dto.setPhone(findUser.getAccount().getPhone());
        dto.setTypeUser(findUser.getTypeUser());
        return dto;
    }
}
