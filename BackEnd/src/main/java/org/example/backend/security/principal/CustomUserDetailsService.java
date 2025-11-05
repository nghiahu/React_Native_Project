package org.example.backend.security.principal;

import lombok.RequiredArgsConstructor;
import org.example.backend.model.entity.Account;
import org.example.backend.repository.AccountRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final AccountRepository accountRepo;

    @Override
    public UserDetails loadUserByUsername(String login) throws UsernameNotFoundException {

        Account account;

        if (login.contains("@")) {
            account = accountRepo.findByEmail(login)
                    .orElseThrow(() -> new UsernameNotFoundException("Email không tồn tại"));
        }
        else if (login.matches("\\d+")) {
            account = accountRepo.findByPhone(login)
                    .orElseThrow(() -> new UsernameNotFoundException("Số điện thoại không tồn tại"));
        }
        else {
            account = accountRepo.findByUsername(login)
                    .orElseThrow(() -> new UsernameNotFoundException("Username không tồn tại"));
        }

        return new CustomUserDetails(account);
    }
}
