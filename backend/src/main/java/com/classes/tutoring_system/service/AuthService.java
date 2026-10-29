package com.classes.tutoring_system.service;

import com.classes.tutoring_system.Jwt.CustomUserDetailsService;
import com.classes.tutoring_system.Jwt.JwtService;
import com.classes.tutoring_system.dto.LoginRequest;
import com.classes.tutoring_system.dto.LoginResponse;
import com.classes.tutoring_system.entities.User;
import com.classes.tutoring_system.repositories.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.classes.tutoring_system.SecurityConfig;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepo userRepo;
    private final PasswordEncoder encoder;
    private final CustomUserDetailsService customUserDetailsService;
    private final JwtService jwtService;

    public LoginResponse authUser(LoginRequest request){
        System.out.println("AUTH ATTEMPT: " + request.getEmail());
        User user = userRepo.findByEmail(request.getEmail()).orElseThrow();

        if(!encoder.matches(request.getPassword(), user.getPassword())){
            throw new RuntimeException("Wrong password");
        }

        UserDetails userDetails = customUserDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtService.generateToken(userDetails);

        return new LoginResponse(user.getId(), user.getEmail(), user.getRole(), token);
    }
    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
