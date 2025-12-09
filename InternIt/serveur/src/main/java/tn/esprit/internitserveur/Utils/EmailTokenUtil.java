package tn.esprit.internitserveur.Utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.util.Date;
import java.util.function.Function;

@Component
public class EmailTokenUtil {

    public static final String secret ="VKUeiGgYaSFGjpRiQtf99M9/KwIj1qo9cpIO+hIcADmeWsRn8zm1VhnHeqSNdICQ";
    //public static final String secret ="9F54CNpioi09kyzYe4vc3NaviFL6i6I9ZsdDykaVtIvwsjz4LUQPnTAMa2mpZwy9";
    private static final long EXPIRATION_TIME_MS = 1000 * 60  * 24; // 24 hours

    public String generateTokenEmail(String email) {
        return Jwts.builder()
                .setSubject(email)
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME_MS))
                .signWith(getSigningKeyEmail())
                .compact();
    }

    public String extractEmail(String token) {
        return extractClaimEmail(token, Claims::getSubject);
    }

    public boolean isTokenValidEmail(String token) {
        return !isTokenExpiredEmail(token);
    }

    private Claims extractAllClaimsEmail(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKeyEmail())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private <T> T extractClaimEmail(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaimsEmail(token);
        return claimsResolver.apply(claims);
    }

    private boolean isTokenExpiredEmail(String token) {
        final Date expiration = extractAllClaimsEmail(token).getExpiration();
        return expiration.before(Date.from(Instant.now()));
    }

    private SecretKey getSigningKeyEmail() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }
}
