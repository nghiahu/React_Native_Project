package org.example.backend.repository;

import org.example.backend.model.entity.MessageReaction;
import org.example.backend.model.entity.Messages;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MessageReactionRepository extends JpaRepository<MessageReaction, Long> {
    Optional<MessageReaction> findByMessageAndUser(Messages message, User user);
    
    List<MessageReaction> findByMessage(Messages message);
    
    @Query("SELECT mr FROM MessageReaction mr WHERE mr.message = :message")
    List<MessageReaction> findAllByMessage(@Param("message") Messages message);
}

