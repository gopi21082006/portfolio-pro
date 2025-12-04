package com.portfoliopro.controller;

import com.google.api.core.ApiFuture;
import com.google.cloud.firestore.*;
import com.portfoliopro.dto.PortfolioData;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutionException;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {
    
    @Autowired
    private Firestore firestore;
    
    @PostMapping("/save/{userId}")
    public ResponseEntity<?> savePortfolio(
            @PathVariable String userId,
            @Valid @RequestBody PortfolioData portfolioData) {
        
        try {
            // Create a map of the portfolio data
            Map<String, Object> data = new HashMap<>();
            data.put("fullName", portfolioData.getFullName());
            data.put("jobTitle", portfolioData.getJobTitle());
            data.put("email", portfolioData.getEmail());
            data.put("phone", portfolioData.getPhone());
            data.put("bio", portfolioData.getBio());
            data.put("location", portfolioData.getLocation());
            data.put("website", portfolioData.getWebsite());
            data.put("linkedin", portfolioData.getLinkedin());
            data.put("github", portfolioData.getGithub());
            data.put("twitter", portfolioData.getTwitter());
            data.put("dribbble", portfolioData.getDribbble());
            data.put("skills", portfolioData.getSkills());
            data.put("experience", portfolioData.getExperience());
            data.put("education", portfolioData.getEducation());
            data.put("projects", portfolioData.getProjects());
            data.put("updatedAt", FieldValue.serverTimestamp());
            
            // Save to Firestore
            DocumentReference docRef = firestore.collection("portfolios").document(userId);
            ApiFuture<WriteResult> result = docRef.set(data);
            
            Map<String, Object> response = new HashMap<>();
            response.put("status", "success");
            response.put("message", "Portfolio saved successfully");
            response.put("userId", userId);
            response.put("updateTime", result.get().getUpdateTime().toString());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("status", "error");
            error.put("message", "Failed to save portfolio: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @GetMapping("/load/{userId}")
    public ResponseEntity<?> loadPortfolio(@PathVariable String userId) {
        try {
            DocumentReference docRef = firestore.collection("portfolios").document(userId);
            ApiFuture<DocumentSnapshot> future = docRef.get();
            DocumentSnapshot document = future.get();
            
            Map<String, Object> response = new HashMap<>();
            
            if (document.exists()) {
                response.put("status", "success");
                response.put("data", document.getData());
                response.put("exists", true);
            } else {
                response.put("status", "success");
                response.put("data", new HashMap<>());
                response.put("exists", false);
                response.put("message", "No portfolio found for this user");
            }
            
            return ResponseEntity.ok(response);
            
        } catch (InterruptedException | ExecutionException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("status", "error");
            error.put("message", "Failed to load portfolio: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @DeleteMapping("/delete/{userId}")
    public ResponseEntity<?> deletePortfolio(@PathVariable String userId) {
        try {
            DocumentReference docRef = firestore.collection("portfolios").document(userId);
            ApiFuture<WriteResult> result = docRef.delete();
            
            Map<String, Object> response = new HashMap<>();
            response.put("status", "success");
            response.put("message", "Portfolio deleted successfully");
            response.put("userId", userId);
            response.put("deleteTime", result.get().getUpdateTime().toString());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("status", "error");
            error.put("message", "Failed to delete portfolio: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        try {
            firestore.listCollections();
            return ResponseEntity.ok("Portfolio service is healthy");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Portfolio service error: " + e.getMessage());
        }
    }
}
