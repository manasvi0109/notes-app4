package com.notesapp.repository;

import com.notesapp.entity.Note;
import com.notesapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface NoteRepository extends JpaRepository<Note, UUID> {
    
    List<Note> findByUserOrderByUpdatedAtDesc(User user);
    
    Optional<Note> findByIdAndUser(UUID id, User user);
    
    Optional<Note> findByShareToken(String shareToken);
    
    boolean existsByShareToken(String shareToken);
}
