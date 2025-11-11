package org.example.backend.controller;

import org.example.backend.model.dto.request.UpdateProfileRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.SearchUserResponse;
import org.example.backend.model.dto.response.UserProfileResponse;
import org.example.backend.service.ProfileService;
import org.example.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private ProfileService profileService;

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getMyProfile(Authentication authentication) {
        return new ResponseEntity<>(new ApiResponse<>(true, "get_profile_success", profileService.getUserProfile(authentication), null, LocalDateTime.now()), HttpStatus.OK);
    }

    @GetMapping("otherProfile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getOtherProfile(@RequestParam Long userId) {
        return new ResponseEntity<>(new ApiResponse<>(true, "get_profile_success", profileService.getOtherProfile(userId), null, LocalDateTime.now()), HttpStatus.OK);
    }

    @PutMapping("/profile")
    public String updateProfile(@RequestBody UpdateProfileRequest request, Authentication authentication) {
        profileService.updateProfile(authentication, request);
        return "Profile updated successfully";
    }

    @GetMapping("/searchUser")
    public ResponseEntity<List<SearchUserResponse>> searchUsers(@RequestParam String keyword) {
        return new ResponseEntity<>(userService.searchUserByName(keyword), HttpStatus.OK);
    }
}