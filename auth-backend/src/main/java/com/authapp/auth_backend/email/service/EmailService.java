package com.authapp.auth_backend.email.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;
    private final String fromEmail;

    public EmailService(JavaMailSender mailSender, 
                       @Value("${app.mail.from}") String fromEmail) {
        this.mailSender = mailSender;
        this.fromEmail = fromEmail;
    }

    public void sendLoginNotification(String toEmail, String username) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Nouvelle connexion détectée");
            
            String formattedDate = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("dd/MM/yyyy à HH:mm:ss"));
            
            message.setText(
                "Bonjour " + username + ",\n\n" +
                "Nous avons détecté une nouvelle connexion à votre compte.\n\n" +
                "Date et heure : " + formattedDate + "\n\n" +
                "Si ce n'était pas vous, veuillez contacter immédiatement l'administrateur.\n\n" +
                "Cordialement,\n" +
                "L'équipe"
            );

            mailSender.send(message);
            System.out.println("Email de connexion envoyé à : " + toEmail);
            
        } catch (Exception e) {
            System.err.println("mail non envoyé : " + e.getMessage());
            
        }
    }
}