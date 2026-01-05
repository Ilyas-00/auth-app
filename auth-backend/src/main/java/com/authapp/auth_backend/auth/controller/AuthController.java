package com.authapp.auth_backend.auth.controller;

import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.authapp.auth_backend.auth.dto.LoginRequest;
import com.authapp.auth_backend.auth.dto.LoginResponse;
import com.authapp.auth_backend.auth.service.AuthService;
import com.authapp.auth_backend.auth.dto.TokenRefreshResult;
   

@RestController
public class AuthController {
    private final AuthService authService;
    
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/api/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request){
        LoginResponse response = authService.login(request); 

        ResponseCookie springCookie = ResponseCookie.from("refresh_token", response.getRefreshToken())
            .httpOnly(true)
            .secure(false)
            .path("/api/refresh")
            .maxAge(7 * 24 * 60 * 60) 
            .sameSite("Strict")
            .build();

                
       return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, springCookie.toString())
            .body(response);

    }

    @PostMapping("/api/refresh")
    public ResponseEntity<TokenRefreshResult> refreshToken(@CookieValue(value = "refresh_token", required = false) String refreshToken) {

        TokenRefreshResult response = authService.refreshToken(refreshToken);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/api/logout")
    public ResponseEntity<Map<String, String>> logout() {
        ResponseCookie cookie = ResponseCookie.from("refresh_token", "")
            .httpOnly(true)
            .secure(false)
            .path("/api/refresh")
            .maxAge(0)
            .sameSite("Strict")
            .build();

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(Map.of("message", "deco")); 
    }


}   




