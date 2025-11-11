package org.example.backend.repository;

import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByAccount_Username(String username);
    @Query("SELECT u FROM User u WHERE " +
            "(LOWER(u.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "OR LOWER(u.account.username) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
            "AND u.account.username <> :currentUsername")
    List<User> searchByUsernameOrFullNameExcludeSelf(
            @Param("keyword") String keyword,
            @Param("currentUsername") String currentUsername
    );

}
