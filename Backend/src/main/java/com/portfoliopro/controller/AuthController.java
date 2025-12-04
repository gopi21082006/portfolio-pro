package com.portfoliopro.controller;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import com.portfoliopro.dto.AuthRequest;
import com.portfoliopro.dto.AuthResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private FirebaseAuth firebaseAuth;
    
    @PostMapping("/verify")
    public ResponseEntity<?> verifyToken(@Valid @RequestBody AuthRequest authRequest) {
        try {
            // Verify Firebase ID Token
            FirebaseToken decodedToken = firebaseAuth.verifyIdToken(authRequest.getIdToken());
            
            String uid = decodedToken.getUid();
            String email = decodedToken.getEmail();
            String name = decodedToken.getName();
            String picture = decodedToken.getPicture();
            
            AuthResponse response = new AuthResponse(
                "success",
                uid,
                email,
                name,
                picture
            );
            
            return ResponseEntity.ok(response);
            
        } catch (FirebaseAuthException e) {
            return ResponseEntity.status(401).body(
                new AuthResponse("error", null, null, null, null)
            );
        } catch (Exception e) {
            return ResponseEntity.status(500).body(
                new AuthResponse("error", null, null, null, null)
            );
        }
    }
    
    @PostMapping("/create-custom-token")
    public ResponseEntity<?> createCustomToken(@RequestParam String uid) {
        try {
            String customToken = firebaseAuth.createCustomToken(uid);
            return ResponseEntity.ok(customToken);
        } catch (FirebaseAuthException e) {
            return ResponseEntity.status(500).body("Error creating custom token: " + e.getMessage());
        }
    }
    
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Auth service is healthy");
    }
}
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    // ... existing code ...
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("timestamp", LocalDateTime.now().toString());
        response.put("service", "PortfolioPro Backend");
        return ResponseEntity.ok(response);
    }
    
    // ... existing code ...
}