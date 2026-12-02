
package com.bank.admin;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(
    originPatterns = {
        "http://localhost:5173",
        "https://*.vercel.app"
    }
)
public class AdminAuthController {

    private final AuthenticationManager authenticationManager;

    public AdminAuthController(
            AuthenticationManager authenticationManager) {
        this.authenticationManager = authenticationManager;
    }

    @PostMapping("/login")
    public ResponseEntity<?> adminLogin(
            @RequestBody Map<String, String> credentials) {

        try {
            Authentication authentication =
                authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                        credentials.get("email"),
                        credentials.get("password")
                    )
                );

            return ResponseEntity.ok(
                Map.of(
                    "message", "Admin login successful",
                    "email", authentication.getName(),
                    "role", "ADMIN"
                )
            );

        } catch (Exception e) {
            return ResponseEntity.status(401).body(
                Map.of("message", "Invalid admin email or password")
            );
        }
    }
}
