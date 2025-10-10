package com.choco_chill_backend.service;

import com.choco_chill_backend.dto.RegisterRequest;
import com.choco_chill_backend.model.User;
import com.choco_chill_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    public User createUser(RegisterRequest req) {
        User u = new User();
        u.setUsername(req.getUsername());
        u.setPassword(passwordEncoder.encode(req.getPassword()));
        u.setFullName(req.getFullName());
        // default role
        u.setRoles("ROLE_USER");
        return userRepository.save(u);
    }

    public User save(User user) {
        return userRepository.save(user);
    }
}
