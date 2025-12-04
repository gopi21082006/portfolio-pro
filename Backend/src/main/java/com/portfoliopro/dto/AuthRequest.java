package com.portfoliopro.dto;

import jakarta.validation.constraints.NotBlank;

public class AuthRequest {
    
    @NotBlank(message = "ID token is required")
    private String idToken;
    
    // Default constructor
    public AuthRequest() {}
    
    // Parameterized constructor
    public AuthRequest(String idToken) {
        this.idToken = idToken;
    }
    
    // Getters and Setters
    public String getIdToken() {
        return idToken;
    }
    
    public void setIdToken(String idToken) {
        this.idToken = idToken;
    }
}