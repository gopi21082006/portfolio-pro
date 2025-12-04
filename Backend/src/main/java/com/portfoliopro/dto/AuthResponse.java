package com.portfoliopro.dto;

public class AuthResponse {
    private String status;
    private String uid;
    private String email;
    private String name;
    private String picture;
    
    // Constructors
    public AuthResponse() {}
    
    public AuthResponse(String status, String uid, String email, String name, String picture) {
        this.status = status;
        this.uid = uid;
        this.email = email;
        this.name = name;
        this.picture = picture;
    }
    
    // Getters and Setters
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getUid() {
        return uid;
    }
    
    public void setUid(String uid) {
        this.uid = uid;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getPicture() {
        return picture;
    }
    
    public void setPicture(String picture) {
        this.picture = picture;
    }
}