package co.huellaamiga.api.auth;

import co.huellaamiga.api.exception.NoAutenticadoException;
import java.time.Duration;
import java.time.Instant;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Service;

@Service
public class TokenService {

    private final JwtEncoder encoder;
    private final JwtDecoder decoder;

    public TokenService(JwtEncoder encoder, JwtDecoder decoder) {
        this.encoder = encoder;
        this.decoder = decoder;
    }

    public String crear(Usuario usuario) {
        Instant ahora = Instant.now();
        JwtClaimsSet datos = JwtClaimsSet.builder()
            .subject(usuario.correo())
            .issuedAt(ahora)
            .expiresAt(ahora.plus(Duration.ofHours(2)))
            .claim("nombre", usuario.nombre())
            .build();
        return encoder.encode(JwtEncoderParameters.from(datos)).getTokenValue();
    }

    public String correoDe(String autorizacion) {
        if (autorizacion == null || !autorizacion.startsWith("Bearer ") || autorizacion.substring(7).isBlank()) {
            throw new NoAutenticadoException("Necesitas iniciar sesión.");
        }
        try {
            return decoder.decode(autorizacion.substring(7)).getSubject();
        } catch (JwtException error) {
            throw new NoAutenticadoException("Tu sesión no es válida. Ingresa de nuevo.");
        }
    }
}
