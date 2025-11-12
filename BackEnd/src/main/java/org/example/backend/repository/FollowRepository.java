package org.example.backend.repository;

import org.example.backend.model.entity.Follows;
import org.example.backend.model.entity.User;
import org.example.backend.model.enums.StatusFollow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FollowRepository extends JpaRepository<Follows, Long> {
    Optional<Follows> findByFollowerAndFollowing(User follower, User following);

    List<Follows> findByFollowing(User following);

    List<Follows> findByFollower(User follower);

    List<Follows> findByFollowingAndStatus(User following, StatusFollow status);

    int countFollowsByFollowing(User following);

    int countFollowsByFollower(User follower);

    int countFollowsByFollowingAndStatus(User following, StatusFollow status);

    int countFollowsByFollowerAndStatus(User follower, StatusFollow status);

    List<Follows> findByFollowerAndStatus(User user, StatusFollow status);

    Follows findByFollowerIdAndFollowing_Id(Long followerId, Long followingId);
}
