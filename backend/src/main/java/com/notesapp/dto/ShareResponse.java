package com.notesapp.dto;

public class ShareResponse {
    
    private String shareUrl;
    
    // Constructors
    public ShareResponse() {}
    
    public ShareResponse(String shareUrl) {
        this.shareUrl = shareUrl;
    }
    
    // Getters and Setters
    public String getShareUrl() {
        return shareUrl;
    }
    
    public void setShareUrl(String shareUrl) {
        this.shareUrl = shareUrl;
    }
}
