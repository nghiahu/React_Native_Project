package org.example.backend.service.impl;

import org.example.backend.model.dto.response.FollowResponse;
import org.example.backend.model.entity.Follows;
import org.example.backend.model.entity.User;
import org.example.backend.model.enums.StatusFollow;
import org.example.backend.model.enums.TypeUser;
import org.example.backend.repository.FollowRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.FollowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FollowingServiceImpl implements FollowService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FollowRepository followsRepository;

    @Override
    public Follows createFollow(Long followingId) {
    String username = SecurityContextHolder.getContext().getAuthentication().getName();
    User user = userRepository.findByAccount_Username(username)
            .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
    User following = userRepository.findById(followingId)
            .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng muốn follow"));
    if(following.getId().equals(user.getId())) {
        throw new IllegalArgumentException("Không thể follow chính mình");
    }
    boolean exists = followsRepository.findByFollowerAndFollowing(user, following).isPresent();
    if (exists) {
        throw new IllegalArgumentException("Đã follow người này rồi");
    }
    Follows follow = new Follows();
    follow.setFollower(user);
    follow.setFollowing(following);
    if (following.getTypeUser() == TypeUser.PRIVATE) {
        follow.setStatus(StatusFollow.PENDING);
    } else {
        follow.setStatus(StatusFollow.ACCEPTED);
    }
        return followsRepository.save(follow);
    }

    @Override
    public String acceptFollow(Long followId) {
    String username = SecurityContextHolder.getContext().getAuthentication().getName();
    User user = userRepository.findByAccount_Username(username)
            .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        Follows follow = followsRepository.findById(followId).orElseThrow(() -> new RuntimeException("Không tìm thấy follow"));
        if(follow.getFollowing().getId().equals(user.getId())) {
            follow.setStatus(StatusFollow.ACCEPTED);
            followsRepository.save(follow);
            return "Đồng ý follow thành công";
        }else{
            return "Bạn không có quyền chấp nhận follow này";
        }
    }

    @Override
    public String rejectFollow(Long followId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        Follows follow = followsRepository.findById(followId).orElseThrow(() -> new RuntimeException("Không tìm thấy follow"));
        if(follow.getFollowing().getId().equals(user.getId())) {
            deleteFollow(followId);
            return "Từ chỗi follow thành công";
        }else{
            return "Bạn không có quyền từ chối follow này";
        }
    }

    @Override
    public List<FollowResponse> getAllFollows(Long followId) {
        User user = userRepository.findById(followId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        List<Follows> follows = followsRepository.findByFollowingAndStatus(user, StatusFollow.ACCEPTED);

        return follows.stream()
                .map(f -> mapToResponse(f, true))
                .toList();
    }

    @Override
    public List<FollowResponse> getAllFollowings(Long followId) {
        User user = userRepository.findById(followId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        List<Follows> follows = followsRepository.findByFollowerAndStatus(user, StatusFollow.ACCEPTED);

        return follows.stream()
                .map(f -> mapToResponse(f, false))
                .toList();
    }


    @Override
    public List<FollowResponse> GetFollowPending(Long followId) {
        User user = userRepository.findById(followId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        List<Follows> follows = followsRepository.findByFollowingAndStatus(user, StatusFollow.PENDING);

        return follows.stream()
                .map(f -> mapToResponse(f, true))
                .toList();
    }


    @Override
    public void deleteFollow(Long followId) {
        followsRepository.deleteById(followId);
    }

    @Override
    public StatusFollow checkFollow(Long followingId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        User following = userRepository.findById(followingId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        return followsRepository.findByFollowerAndFollowing(user, following)
                .map(Follows::getStatus)
                .orElse(null);
    }

    @Override
    public int countFollowers() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        return followsRepository.countFollowsByFollowingAndStatus(user, StatusFollow.ACCEPTED);
    }

    @Override
    public int countFollowings() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        return followsRepository.countFollowsByFollowerAndStatus(user, StatusFollow.ACCEPTED);
    }

    @Override
    public int countFollowersByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        return followsRepository.countFollowsByFollowingAndStatus(user, StatusFollow.ACCEPTED);
    }

    @Override
    public int countFollowingsByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        return followsRepository.countFollowsByFollowerAndStatus(user, StatusFollow.ACCEPTED);
    }

    private FollowResponse mapToResponse(Follows follow, boolean isFollowerList) {
        FollowResponse res = new FollowResponse();
        res.setFollowId(follow.getId());
        User target = isFollowerList ? follow.getFollower() : follow.getFollowing();
        res.setUserId(target.getId());
        res.setUsername(target.getAccount().getUsername());
        res.setFullName(target.getFullName());
        res.setAvatarUrl(target.getAvatarUrl());
        return res;
    }

}
