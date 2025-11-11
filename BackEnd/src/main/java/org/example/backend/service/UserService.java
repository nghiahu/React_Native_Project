package org.example.backend.service;

import org.example.backend.model.dto.response.SearchUserResponse;

import java.util.List;

public interface UserService {
    List<SearchUserResponse> searchUserByName(String keyword);
}
