package com.classes.tutoring_system.Jwt;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwt;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.JwtParser;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import static io.jsonwebtoken.Jwts.*;

@Service
public class JwtService {
    @Value("${jwt.secret}")
    private String secretKey;
    @Value("${jwt.expiration}")
    private long expiration;

    private SecretKey getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(this.secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(UserDetails userDetails){
        return builder().subject((userDetails.getUsername()))
                .issuedAt(new Date())
                .expiration(new Date(new Date().getTime() + expiration))
                .signWith(getSigningKey()).compact();
    }

    public String extractUsername(String token){
        JwtParser jwtParser = parser()
                .verifyWith(getSigningKey())
                .build();

        Claims claims = jwtParser.parseSignedClaims(token).getPayload();
        return claims.getSubject();
    }
    public Date extractExpiration(String token){
        JwtParser jwtParser = parser().verifyWith(getSigningKey()).build();
        Claims claims = jwtParser.parseSignedClaims(token).getPayload();
        return claims.getExpiration();
    }
    public boolean isTokenExpired(String token){
        Date expiration = extractExpiration(token);
        return expiration.before(new Date());
    }
    public boolean isTokenValid(String token, UserDetails userDetails){
        String username = extractUsername(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }
}
