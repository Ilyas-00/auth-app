package com.authapp.auth_backend.config;

import org.springframework.boot.autoconfigure.security.oauth2.resource.OAuth2ResourceServerProperties.Jwt;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
//import static org.springframework.security.config.Customizer.withDefaults;

import org.springframework.web.cors.UrlBasedCorsConfigurationSource;


import java.util.List;


@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain web(HttpSecurity http) throws Exception {
        http
            .csrf(csrf ->csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .authorizeHttpRequests((authorize ) -> authorize
            .requestMatchers("/api/login", "/api/refresh","/api/logout").permitAll()
            // requestMatchers is a filtre spring security
            // when url come he have a role
            .requestMatchers("/api/admin/**").hasRole("RESPONSABLE_IT")
            .requestMatchers("/api/lead/**").hasAnyRole("TECHLEAD", "RESPONSABLE_IT")
            .requestMatchers("/api/dev/**").hasAnyRole("DEVELOPPEUR", "TECHLEAD", "RESPONSABLE_IT")
            
            //.requestMatchers("/api/categories/**", "/api/products/**").hasAnyRole("TECHLEAD", "RESPONSABLE_IT")

            //.requestMatchers("/test").authenticated()
                .anyRequest().authenticated()
            )
        .oauth2ResourceServer(oauth2 -> oauth2
	        //.jwt(withDefaults())
            .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter()))
		);
        return http.build(); 
    }

    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter grantedAuthoritiesConverter = new JwtGrantedAuthoritiesConverter(); 
        grantedAuthoritiesConverter.setAuthoritiesClaimName("realm_access.roles"); 
        grantedAuthoritiesConverter.setAuthorityPrefix("ROLE_"); 

        JwtAuthenticationConverter jwtAuthenticationConverter = new JwtAuthenticationConverter(); 
        jwtAuthenticationConverter.setJwtGrantedAuthoritiesConverter(grantedAuthoritiesConverter);
        return jwtAuthenticationConverter; 
    }


    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
            CorsConfiguration config = new CorsConfiguration();
            config.setAllowedOrigins(List.of("http://localhost:3000"));
            config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
            config.setAllowedHeaders(List.of("*"));
            config.setAllowCredentials(true);
            config.setExposedHeaders(List.of("Authorization"));

            UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
            source.registerCorsConfiguration("/**", config); 
            return source;
            }
    }



