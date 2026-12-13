
package com.campusfix.campusfix.controller;

import org.springframework.web.bind.annotation.*;
import com.campusfix.campusfix.entity.AppUser;
import org.springframework.http.ResponseEntity;
import java.util.Map;
import com.campusfix.campusfix.service.UserService;
import com.campusfix.campusfix.service.JwtService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService,
                          JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    // User Registration
    @PostMapping("/register")
    public Map<String, Object> registerUser(
            @Valid @RequestBody AppUser user) {

        AppUser savedUser = userService.registerUser(user);

        return Map.of(
            "id", savedUser.getId(),
            "name", savedUser.getName(),
            "email", savedUser.getEmail(),
            "role", savedUser.getRole(),
            "message", "Registration successful"
        );
    }

    // User Login
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
        @RequestBody AppUser user) {
        AppUser loggedUser = userService.loginUser(
            user.getEmail(),
            user.getPassword()
        );

        if (loggedUser == null) {
            return ResponseEntity.status(401)
                .body(Map.of(
                    "error", "Invalid email or password"
                ));
        }

        String token = jwtService.generateToken(
            loggedUser.getEmail(),
            loggedUser.getRole()
        );

        return ResponseEntity.ok(Map.of(
            "id", loggedUser.getId(),
            "name", loggedUser.getName(),
            "email", loggedUser.getEmail(),
            "role", loggedUser.getRole(),
            "token", token,
            "message", "Login successful"
        ));
    }
}
