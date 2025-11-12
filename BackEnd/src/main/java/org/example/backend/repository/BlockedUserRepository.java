package org.example.backend.repository;

import org.example.backend.model.entity.BlockedUser;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BlockedUserRepository extends JpaRepository<BlockedUser, Long> {
    Optional<BlockedUser> findByBlockerAndBlocked(User blocker, User blocked);
    
    boolean existsByBlockerAndBlocked(User blocker, User blocked);
}

