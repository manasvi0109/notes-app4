package com.notesapp.controller;

import com.notesapp.dto.ApiResponse;
import com.notesapp.dto.NoteResponse;
import com.notesapp.service.NotesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/share")
@CrossOrigin(origins = "*")
public class ShareController {

    @Autowired
    private NotesService notesService;

    @GetMapping("/{token}")
    public ResponseEntity<ApiResponse<NoteResponse>> getSharedNote(@PathVariable String token) {
        try {
            NoteResponse note = notesService.getSharedNote(token);
            return ResponseEntity.ok(ApiResponse.success(note));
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
