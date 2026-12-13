
package com.campusfix.campusfix.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.campusfix.campusfix.entity.AppUser;
import com.campusfix.campusfix.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository repository,
                       PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register a new student
    public AppUser registerUser(AppUser user) {

        if (repository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        AppUser newUser = new AppUser();

        newUser.setName(user.getName());
        newUser.setEmail(user.getEmail());

        newUser.setPassword(
            passwordEncoder.encode(user.getPassword())
        );

        // Public registration always creates STUDENT
        newUser.setRole("STUDENT");

        return repository.save(newUser);
    }

    // Login user
    public AppUser loginUser(String email, String password) {

        AppUser user = repository.findByEmail(email).orElse(null);

        if (user != null &&
            passwordEncoder.matches(password, user.getPassword())) {

            return user;
        }

        return null;
    }
}
