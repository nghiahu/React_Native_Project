package org.example.backend.repository;

import org.example.backend.model.entity.Likes;
import org.example.backend.model.entity.Post;
import org.example.backend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LikesRepository extends JpaRepository<Likes, Long> {
    Optional<Likes> findByPostAndUser(Post post, User user);
    
    @Query("SELECT COUNT(l) FROM Likes l WHERE l.post = :post")
    Long countByPost(@Param("post") Post post);
    
    boolean existsByPostAndUser(Post post, User user);
}

