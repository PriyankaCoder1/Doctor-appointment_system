package com.doctorapp.dto;

import com.doctorapp.model.User;

public class AuthResponse {
    
    private String token;
    private String refreshToken;
    private String tokenType = "Bearer";
    private UserDto user;
    
    // Constructors
    public AuthResponse() {}
    
    public AuthResponse(String token, String refreshToken, String tokenType, UserDto user) {
        this.token = token;
        this.refreshToken = refreshToken;
        this.tokenType = tokenType;
        this.user = user;
    }
    
    // Getters and Setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRefreshToken() {
        return refreshToken;
    }

    public void setRefreshToken(String refreshToken) {
        this.refreshToken = refreshToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public void setTokenType(String tokenType) {
        this.tokenType = tokenType;
    }

    public UserDto getUser() {
        return user;
    }

    public void setUser(UserDto user) {
        this.user = user;
    }
    
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private User.UserRole role;
        
        // Constructors
        public UserDto() {}
        
        public UserDto(Long id, String name, String email, User.UserRole role) {
            this.id = id;
            this.name = name;
            this.email = email;
            this.role = role;
        }
        
        // Getters and Setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public User.UserRole getRole() {
            return role;
        }

        public void setRole(User.UserRole role) {
            this.role = role;
        }
        
        public static UserDto fromUser(User user) {
            return new UserDto(user.getId(), user.getName(), user.getEmail(), user.getRole());
        }
    }
} 