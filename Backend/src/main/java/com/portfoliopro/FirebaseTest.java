package com.portfoliopro;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class FirebaseTest {

    @Test
    void testFirebaseInitialization() {
        try {
            // Test 1: Check if Firebase app initializes
            if (FirebaseApp.getApps().isEmpty()) {
                InputStream serviceAccount = getClass()
                    .getClassLoader()
                    .getResourceAsStream("firebase-service-account.json");
                
                assertNotNull(serviceAccount, "Firebase service account file not found");
                
                FirebaseOptions options = FirebaseOptions.builder()
                    .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                    .build();
                
                FirebaseApp.initializeApp(options);
            }
            
            FirebaseApp app = FirebaseApp.getInstance();
            assertNotNull(app, "FirebaseApp should not be null");
            System.out.println("✅ Firebase App Name: " + app.getName());
            System.out.println("✅ Firebase Project ID: " + app.getOptions().getProjectId());
            
            // Test 2: Verify Firebase Auth works
            FirebaseAuth auth = FirebaseAuth.getInstance();
            assertNotNull(auth, "FirebaseAuth should not be null");
            
            System.out.println("✅ Firebase initialization successful!");
            
        } catch (Exception e) {
            fail("Firebase initialization failed: " + e.getMessage());
            e.printStackTrace();
        }
    }

    @Test
    void testServiceAccountFile() {
        try {
            // Read and verify the JSON file
            String content = new String(Files.readAllBytes(
                Paths.get("src/main/resources/firebase-service-account.json")
            ));
            
            assertTrue(content.contains("\"type\": \"service_account\""), 
                "Should be a service account type");
            assertTrue(content.contains("\"project_id\""), 
                "Should have project_id field");
            assertTrue(content.contains("\"private_key\""), 
                "Should have private_key field");
            assertTrue(content.contains("\"client_email\""), 
                "Should have client_email field");
            
            System.out.println("✅ Service account file is valid");
            
        } catch (Exception e) {
            fail("Service account file validation failed: " + e.getMessage());
        }
    }

    @Test
    void testGoogleCredentials() {
        try {
            InputStream serviceAccount = getClass()
                .getClassLoader()
                .getResourceAsStream("firebase-service-account.json");
            
            GoogleCredentials credentials = GoogleCredentials.fromStream(serviceAccount);
            assertNotNull(credentials, "Credentials should not be null");
            
            // Test if credentials can be refreshed
            credentials.refreshIfExpired();
            
            System.out.println("✅ GoogleCredentials created successfully");
            System.out.println("✅ Account: " + ((GoogleCredentials) credentials).getAccount());
            
        } catch (Exception e) {
            fail("GoogleCredentials test failed: " + e.getMessage());
            e.printStackTrace();
        }
    }
}