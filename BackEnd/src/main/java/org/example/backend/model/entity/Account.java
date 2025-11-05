package org.example.backend.model.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.AssertTrue;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;
    @Column(nullable = false)
    private String password;
    @Column(unique = true)
    private String email;
    @Column(unique = true)
    private String phone;
    @ManyToOne
    @JoinColumn(name = "roleId")
    private Role role;
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    @AssertTrue(message = "Email hoặc phone phải có ít nhất một giá trị")
    public boolean isEmailOrPhoneValid() {
        return (email != null && !email.isBlank()) || (phone != null && !phone.isBlank());
    }

}
