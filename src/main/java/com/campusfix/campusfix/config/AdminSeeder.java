
package com.campusfix.campusfix.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.campusfix.campusfix.entity.AppUser;
import com.campusfix.campusfix.repository.UserRepository;

@Component
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;

    @Value("${campusfix.admin.email}")
    private String email;

    @Value("${campusfix.admin.password}")
    private String password;

    public AdminSeeder(UserRepository repository,
                       PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        if (!repository.existsByEmail(email)) {

            AppUser admin = new AppUser();

            admin.setName("CampusFix Admin");
            admin.setEmail(email);
            admin.setPassword(passwordEncoder.encode(password));
            admin.setRole("ADMIN");

            repository.save(admin);

            System.out.println("Admin account created!");
        }
    }
}
