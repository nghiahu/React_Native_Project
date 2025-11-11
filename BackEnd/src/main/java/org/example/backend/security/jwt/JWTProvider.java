package org.example.backend.security.jwt;

import io.jsonwebtoken.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.function.Function;

@Component
@Slf4j
public class JWTProvider {
    @Value("${jwt.secret}")
    private String jwtSecret;
    @Value("${jwt.expire}")
    private long jwtExpire;
    @Value("${jwt.refresh}")
    private long jwtRefresh;

    public String generateToken(String username, String role) {
        Date now = new Date();
        return Jwts.builder()
                .setSubject(username)
                .claim("role", role)
                .setIssuedAt(now)
                .setExpiration(new Date(now.getTime() + jwtExpire))
                .signWith(SignatureAlgorithm.HS512, jwtSecret)
                .compact();
    }public boolean validateToken(String token){
        try{
            Jwts.parser().setSigningKey(jwtSecret).parseClaimsJws(token);
            return true;
        }catch (ExpiredJwtException e){
            log.error("JWT đã hết hạn!");
        }catch (UnsupportedJwtException e){
            log.error("JWT token không được hỗ trợ!");
        }catch (MalformedJwtException e){
            log.error("JWT token dị dạng!");
        }catch (SignatureException e){
            log.error("JWT token lỗi chữ ký!");
        }catch (IllegalArgumentException e){
            log.error("JWT token lỗi lập luận!");
        }
        return false;
    }

    public String generateRefreshToken(String username) {
        Date now = new Date();
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(now)
                .setExpiration(new Date(now.getTime() + jwtRefresh))
                .signWith(SignatureAlgorithm.HS512, jwtSecret)
                .compact();
    }


    public String getUsernameFromToken(String token){
        return Jwts.parser().setSigningKey(jwtSecret).parseClaimsJws(token).getBody().getSubject();
    }

    public String refreshToken(String token, String username) {
        try {
            if (getUsernameFromToken(token).equals(username)) {
                Date now = new Date();
                return Jwts.builder()
                        .setSubject(username)
                        .setIssuedAt(now)
                        .setExpiration(new Date(now.getTime() + jwtRefresh))
                        .signWith(SignatureAlgorithm.HS512, jwtSecret)
                        .compact();
            }
        } catch (Exception e) {
            log.error("Không thể làm mới token: {}", e.getMessage());
        }
        return null;
    }
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = getAllClaimsFromToken(token);
        return claimsResolver.apply(claims);
    }

    private Claims getAllClaimsFromToken(String token) {
        return Jwts.parser()
                .setSigningKey(jwtSecret)
                .parseClaimsJws(token)
                .getBody();
    }
}
