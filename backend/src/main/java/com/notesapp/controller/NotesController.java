package com.notesapp.controller;

import com.notesapp.dto.ApiResponse;
import com.notesapp.dto.NoteRequest;
import com.notesapp.dto.NoteResponse;
import com.notesapp.dto.ShareResponse;
import com.notesapp.service.NotesService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NotesController {

    @Autowired
    private NotesService notesService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NoteResponse>>> getAllNotes(Authentication authentication) {
        String username = authentication.getName();
        List<NoteResponse> notes = notesService.getAllNotes(username);
        return ResponseEntity.ok(ApiResponse.success(notes));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<NoteResponse>> createNote(@Valid @RequestBody NoteRequest request,
                                       Authentication authentication) {
        try {
            String username = authentication.getName();
            NoteResponse note = notesService.createNote(username, request);
            return ResponseEntity.ok(ApiResponse.success(note));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<NoteResponse>> getNoteById(@PathVariable UUID id, Authentication authentication) {
        try {
            String username = authentication.getName();
            NoteResponse note = notesService.getNoteById(username, id);
            return ResponseEntity.ok(ApiResponse.success(note));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<NoteResponse>> updateNote(@PathVariable UUID id,
                                       @Valid @RequestBody NoteRequest request,
                                       Authentication authentication) {
        try {
            String username = authentication.getName();
            NoteResponse note = notesService.updateNote(username, id, request);
            return ResponseEntity.ok(ApiResponse.success(note));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteNote(@PathVariable UUID id, Authentication authentication) {
        try {
            String username = authentication.getName();
            notesService.deleteNote(username, id);
            return ResponseEntity.ok(ApiResponse.success("Note deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/{id}/share")
    public ResponseEntity<ApiResponse<ShareResponse>> shareNote(@PathVariable UUID id, Authentication authentication) {
        try {
            String username = authentication.getName();
            ShareResponse shareResponse = notesService.shareNote(username, id);
            return ResponseEntity.ok(ApiResponse.success(shareResponse));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Inner class for error responses
    public static class ErrorResponse {
        private String message;

        public ErrorResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}
