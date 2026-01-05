package com.authapp.auth_backend.auth.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;

import com.authapp.auth_backend.auth.dto.LoginRequest;
import com.authapp.auth_backend.auth.dto.LoginResponse;
import com.authapp.auth_backend.auth.dto.TokenRefreshResult;
import com.authapp.auth_backend.email.service.EmailService;

@Service
public class AuthService {

    @Value("${authapp.security.keycloak.auth-server-url}")
    private String keycloakUrl;

    @Value("${authapp.security.keycloak.realm}")
    private String realm;

    @Value("${authapp.security.keycloak.resource}")
    private String clientId;

    @Value("${authapp.security.keycloak.credentials.secret}")
    private String clientSecret;
    
    private final RestTemplate restTemplate = new RestTemplate();
    private final EmailService emailService;

    public AuthService(EmailService emailService) {
        this.emailService = emailService;
    }

    public LoginResponse login(LoginRequest request) {
        String tokenUrl = keycloakUrl + "/realms/" + realm + "/protocol/openid-connect/token";

        HttpHeaders headers = new HttpHeaders(); 
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> map = new LinkedMultiValueMap<>(); 
        map.add("username", request.getUsername());
        map.add("password", request.getPassword());
        map.add("grant_type", "password");
        map.add("client_id", clientId);
        map.add("client_secret", clientSecret);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(map, headers);

        ResponseEntity<Map> keycloakResponse = restTemplate.postForEntity(tokenUrl, entity, Map.class);

        Map<String, Object> responseBody = keycloakResponse.getBody();
        String accessToken = (String) responseBody.get("access_token");
        String refreshToken = (String) responseBody.get("refresh_token");

        System.out.println("Access Token: " + accessToken);
        System.out.println("Refresh Token: " + refreshToken);

        //envoie mail lors de la connexion
        String userEmail = request.getUsername() + "@test.com";
        emailService.sendLoginNotification(userEmail, request.getUsername());

        return new LoginResponse(accessToken, refreshToken); 
    }

    public TokenRefreshResult refreshToken(String refreshToken){
        if (refreshToken == null || refreshToken.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Aucun refresh token fourni");
        }

        String tokenUrl = keycloakUrl + "/realms/" + realm + "/protocol/openid-connect/token";

        HttpHeaders headers = new HttpHeaders(); 
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED); 

        MultiValueMap<String, String> map = new LinkedMultiValueMap<>(); 
        map.add("grant_type", "refresh_token");
        map.add("refresh_token", refreshToken);
        map.add("client_id", clientId);
        map.add("client_secret", clientSecret);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(map, headers); 

        ResponseEntity<Map> keycloakResponse = restTemplate.postForEntity(tokenUrl, entity, Map.class);

        Map<String, Object> responseBody = keycloakResponse.getBody();
        String newAccessToken = (String) responseBody.get("access_token");
        String newRefreshToken = (String) responseBody.get("refresh_token"); 

        return new TokenRefreshResult(newAccessToken, newRefreshToken);
    } 
}