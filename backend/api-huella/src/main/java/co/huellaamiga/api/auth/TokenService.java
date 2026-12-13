package co.huellaamiga.api.auth;

import java.time.Duration;
import java.time.Instant;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Service;

@Service
public class TokenService {

    private static final String EMISOR = "huella-amiga";
    private static final Duration VALIDEZ = Duration.ofHours(8);
    private static final String SESION_INVALIDA = "Tu sesión no es válida. Ingresa de nuevo.";

    private final JwtEncoder codificador;
    private final JwtDecoder decodificador;

    public TokenService(JwtEncoder codificador, JwtDecoder decodificador) {
        this.codificador = codificador;
        this.decodificador = decodificador;
    }

    public String crear(String correo) {
        Instant ahora = Instant.now();
        JwtClaimsSet datos = JwtClaimsSet.builder()
                .issuer(EMISOR)
                .issuedAt(ahora)
                .expiresAt(ahora.plus(VALIDEZ))
                .subject(correo)
                .build();
        JwsHeader encabezado = JwsHeader.with(MacAlgorithm.HS256).build();
        return codificador.encode(JwtEncoderParameters.from(encabezado, datos)).getTokenValue();
    }

    public String correoDe(String token) {
        try {
            String correo = decodificador.decode(token).getSubject();
            if (correo == null || correo.isBlank()) {
                throw new NoAutenticadoException(SESION_INVALIDA);
            }
            return correo;
        } catch (JwtException error) {
            throw new NoAutenticadoException(SESION_INVALIDA);
        }
    }
}
