package org.example.backend.repository;

import org.example.backend.model.entity.CommentLikes;
import org.example.backend.model.entity.Comments;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CommentLikesRepository extends JpaRepository<CommentLikes, Long> {
    Optional<CommentLikes> findByCommentAndUser(Comments comment, User user);
    
    @Query("SELECT COUNT(cl) FROM CommentLikes cl WHERE cl.comment = :comment")
    Long countByComment(@Param("comment") Comments comment);
    
    boolean existsByCommentAndUser(Comments comment, User user);
}

