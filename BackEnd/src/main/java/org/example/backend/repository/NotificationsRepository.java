package org.example.backend.repository;

import org.example.backend.model.entity.Notifications;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationsRepository extends JpaRepository<Notifications, Long> {
    List<Notifications> findByUserOrderByCreatedAtDesc(User user);
    
    @Query("SELECT COUNT(n) FROM Notifications n WHERE n.user = :user AND n.isRead = false")
    Long countUnreadNotifications(@Param("user") User user);
    
    List<Notifications> findByUserAndIsReadFalseOrderByCreatedAtDesc(User user);
}

