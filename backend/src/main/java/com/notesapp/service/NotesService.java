package com.notesapp.service;

import com.notesapp.dto.NoteRequest;
import com.notesapp.dto.NoteResponse;
import com.notesapp.dto.ShareResponse;
import com.notesapp.entity.Note;
import com.notesapp.entity.User;
import com.notesapp.repository.NoteRepository;
import com.notesapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.Base64;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class NotesService {

    @Autowired
    private NoteRepository noteRepository;

    @Autowired
    private UserRepository userRepository;

    @Value("${server.port:8080}")
    private String serverPort;

    private final SecureRandom secureRandom = new SecureRandom();

    public List<NoteResponse> getAllNotes(String username) {
        User user = getUserByUsername(username);
        List<Note> notes = noteRepository.findByUserOrderByUpdatedAtDesc(user);
        return notes.stream()
                .map(NoteResponse::new)
                .collect(Collectors.toList());
    }

    public NoteResponse createNote(String username, NoteRequest request) {
        User user = getUserByUsername(username);
        
        Note note = new Note();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setUser(user);
        
        Note savedNote = noteRepository.save(note);
        return new NoteResponse(savedNote);
    }

    public NoteResponse getNoteById(String username, UUID noteId) {
        User user = getUserByUsername(username);
        Note note = noteRepository.findByIdAndUser(noteId, user)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        return new NoteResponse(note);
    }

    public NoteResponse updateNote(String username, UUID noteId, NoteRequest request) {
        User user = getUserByUsername(username);
        Note note = noteRepository.findByIdAndUser(noteId, user)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        
        Note updatedNote = noteRepository.save(note);
        return new NoteResponse(updatedNote);
    }

    public void deleteNote(String username, UUID noteId) {
        User user = getUserByUsername(username);
        Note note = noteRepository.findByIdAndUser(noteId, user)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        noteRepository.delete(note);
    }

    public ShareResponse shareNote(String username, UUID noteId) {
        User user = getUserByUsername(username);
        Note note = noteRepository.findByIdAndUser(noteId, user)
                .orElseThrow(() -> new RuntimeException("Note not found"));
        
        if (note.getShareToken() == null) {
            String shareToken = generateUniqueShareToken();
            note.setShareToken(shareToken);
            noteRepository.save(note);
        }
        
        String shareUrl = "http://localhost:" + serverPort + "/api/share/" + note.getShareToken();
        return new ShareResponse(shareUrl);
    }

    public NoteResponse getSharedNote(String shareToken) {
        Note note = noteRepository.findByShareToken(shareToken)
                .orElseThrow(() -> new RuntimeException("Shared note not found"));
        return new NoteResponse(note);
    }

    private User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    private String generateUniqueShareToken() {
        String token;
        do {
            byte[] randomBytes = new byte[32];
            secureRandom.nextBytes(randomBytes);
            token = Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);
        } while (noteRepository.existsByShareToken(token));
        return token;
    }
}
