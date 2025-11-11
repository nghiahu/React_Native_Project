package org.example.backend.service;

import org.example.backend.model.dto.request.UpdateProfileRequest;
import org.example.backend.model.dto.response.UserProfileResponse;
import org.example.backend.model.entity.User;
import org.springframework.security.core.Authentication;

public interface ProfileService {
    UserProfileResponse  getUserProfile(Authentication authentication);
    User updateProfile(Authentication authentication, UpdateProfileRequest request);
    UserProfileResponse getOtherProfile(Long userId);
}
