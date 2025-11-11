package org.example.backend.service;

import org.example.backend.model.dto.response.FollowResponse;
import org.example.backend.model.entity.Follows;
import org.example.backend.model.enums.StatusFollow;

import java.util.List;

public interface FollowService {
    Follows createFollow(Long followingId);
    String acceptFollow(Long followId);
    String rejectFollow(Long followId);
    List<FollowResponse> getAllFollows(Long followId);
    List<FollowResponse> getAllFollowings(Long followId);
    List<FollowResponse> GetFollowPending(Long followId);
    void deleteFollow(Long followId);
    StatusFollow checkFollow(Long followingId);
    int countFollowers();
    int countFollowings();
    int countFollowersByUserId(Long userId);

    int countFollowingsByUserId(Long userId);

}
