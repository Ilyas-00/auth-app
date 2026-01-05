package com.authapp.auth_backend.domain.category.dto;

import jakarta.validation.constraints.NotBlank;

public class CreateCategoryRequest {
    
    @NotBlank(message = "Le nom de la catégorie ne peut pas être vide")
    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}