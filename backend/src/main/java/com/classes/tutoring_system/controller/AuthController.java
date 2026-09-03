package com.classes.tutoring_system.controller;

import com.classes.tutoring_system.dto.LoginRequest;
import com.classes.tutoring_system.dto.LoginResponse;
import com.classes.tutoring_system.service.AuthService;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/api/auth/login")
    public LoginResponse login (@RequestBody LoginRequest request){
        return authService.authUser(request);
    }

}
