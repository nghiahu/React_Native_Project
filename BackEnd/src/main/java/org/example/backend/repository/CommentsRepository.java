package org.example.backend.repository;

import org.example.backend.model.entity.Comments;
import org.example.backend.model.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentsRepository extends JpaRepository<Comments, Long> {
    List<Comments> findByPost(Post post);
    
    List<Comments> findByPostAndParentIsNull(Post post);
    
    @Query("SELECT c FROM Comments c WHERE c.post = :post AND c.parent IS NULL ORDER BY c.createdAt DESC")
    List<Comments> findTopLevelCommentsByPost(@Param("post") Post post);
    
    @Query("SELECT c FROM Comments c WHERE c.parent = :parent ORDER BY c.createdAt ASC")
    List<Comments> findRepliesByParent(@Param("parent") Comments parent);
}

