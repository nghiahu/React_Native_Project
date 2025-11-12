package org.example.backend.repository;

import org.example.backend.model.entity.Messages;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessagesRepository extends JpaRepository<Messages, Long> {
    @Query("SELECT m FROM Messages m WHERE " +
            "(m.sender = :user1 AND m.receiver = :user2) OR " +
            "(m.sender = :user2 AND m.receiver = :user1) " +
            "ORDER BY m.createdAt ASC")
    List<Messages> findConversationBetweenUsers(@Param("user1") User user1, @Param("user2") User user2);

    @Query("SELECT DISTINCT m.receiver FROM Messages m WHERE m.sender = :user")
    List<User> findReceiversBySender(@Param("user") User user);

    @Query("SELECT DISTINCT m.sender FROM Messages m WHERE m.receiver = :user")
    List<User> findSendersByReceiver(@Param("user") User user);

    @Query("SELECT COUNT(m) FROM Messages m WHERE m.receiver = :user AND m.isRead = false")
    Long countUnreadMessages(@Param("user") User user);
}
