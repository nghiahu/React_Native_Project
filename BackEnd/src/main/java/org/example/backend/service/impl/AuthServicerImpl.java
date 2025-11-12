package org.example.backend.service.impl;

import org.example.backend.model.dto.request.LoginRequest;
import org.example.backend.model.dto.request.RegisterRequest;
import org.example.backend.model.dto.response.ApiResponse;
import org.example.backend.model.dto.response.LoginResponse;
import org.example.backend.model.dto.response.RefreshTokenResponse;
import org.example.backend.model.entity.Account;
import org.example.backend.model.entity.User;
import org.example.backend.model.enums.RoleUser;
import org.example.backend.model.enums.TypeUser;
import org.example.backend.repository.AccountRepository;
import org.example.backend.repository.RoleRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.security.jwt.JWTProvider;
import org.example.backend.security.principal.CustomUserDetails;
import org.example.backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthServicerImpl implements AuthService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    JWTProvider  jwtProvider;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    @Override
    public ApiResponse register(RegisterRequest registerRequest) {

        if (registerRequest.getEmail() != null &&
                accountRepository.findByEmail(registerRequest.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        if (registerRequest.getPhone() != null &&
                accountRepository.findByPhone(registerRequest.getPhone()).isPresent()) {
            throw new RuntimeException("Phone already exists");
        }

        if (accountRepository.findByUsername(registerRequest.getUserName()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        Account account = new Account();

        account.setEmail(registerRequest.getEmail());
        account.setPhone(registerRequest.getPhone());
        account.setUsername(registerRequest.getUserName());
        account.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        account.setRole(roleRepository.findRoleByRoleName(RoleUser.USER));
        Account saved = accountRepository.save(account);

        User newUser = new User();
        newUser.setAccount(account);
        newUser.setAvatarUrl(registerRequest.getAvatar());
        newUser.setFullName(registerRequest.getFullName());
        newUser.setTypeUser(TypeUser.PUBLIC);
        newUser.setWebsite(null);
        newUser.setGender(null);
        User savedUser = userRepository.save(newUser);

        return new ApiResponse<>(
                true,
                "Register successfully",
                saved,
                null,
                LocalDateTime.now()
        );
    }


    @Override
    public LoginResponse login(LoginRequest request) {

        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getLogin(),
                        request.getPassword()
                )
        );

        CustomUserDetails userDetails = (CustomUserDetails) auth.getPrincipal();
        Account account = userDetails.getAccount();

        String accessToken = jwtProvider.generateToken(
                account.getUsername(),
                account.getRole().getRoleName().name()
        );

        String refreshToken = jwtProvider.generateRefreshToken(
                account.getUsername()
        );

        return new LoginResponse(
                account.getId(),
                account.getUsername(),
                account.getEmail(),
                account.getPhone(),
                account.getRole().getRoleName().name(),
                accessToken,
                refreshToken
        );
    }

    @Override
    public RefreshTokenResponse refreshToken(String refreshToken) {
        if (!jwtProvider.validateToken(refreshToken)) {
            throw new RuntimeException("Invalid refresh token");
        }
        String username = jwtProvider.getUsernameFromToken(refreshToken);


        var user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        String newAccessToken = jwtProvider.generateToken(
                username,
                user.getAccount().getRole().getRoleName().name()
        );
        String newRefreshToken = jwtProvider.generateRefreshToken(username);
        return new RefreshTokenResponse(newAccessToken, newRefreshToken);
    }

    @Override
    public Boolean checkEmail(Boolean isUpdate, String email) {
        if (isUpdate) {
            String username = SecurityContextHolder.getContext().getAuthentication().getName();
            User user = userRepository.findByAccount_Username(username)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
            return !accountRepository.existsByEmailAndIdNot(email, user.getId());
        } else {
            return !accountRepository.existsByEmail(email);
        }
    }

    @Override
    public Boolean checkUsername(Boolean isUpdate, String username) {
        if (isUpdate) {
            String usernameLogin = SecurityContextHolder.getContext().getAuthentication().getName();
            User user = userRepository.findByAccount_Username(usernameLogin)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
            return !accountRepository.existsByUsernameAndIdNot(username, user.getId());
        } else {
            return !accountRepository.existsByUsername(username);
        }
    }

    @Override
    public Boolean checkPhone(Boolean isUpdate, String phone) {
        if (isUpdate) {
            String username = SecurityContextHolder.getContext().getAuthentication().getName();
            User user = userRepository.findByAccount_Username(username)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
            return !accountRepository.existsByPhoneAndIdNot(phone, user.getId());
        } else {
            return !accountRepository.existsByPhone(phone);
        }
    }
}
