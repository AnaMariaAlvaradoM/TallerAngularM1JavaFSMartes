package co.tarima.api;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/** Parámetros de práctica en cualquier ruta: ?demora=3000 y ?simularError=500 */
@Component
public class PracticaFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        System.out.println(req.getMethod() + " " + req.getRequestURI()
            + (req.getQueryString() != null ? "?" + req.getQueryString() : ""));
        int demora = numero(req.getParameter("demora"));
        int error = numero(req.getParameter("simularError"));
        if (demora > 0) {
            try { Thread.sleep(demora); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        if (error > 0) {
            res.setStatus(error);
            res.setContentType("application/json;charset=UTF-8");
            res.getWriter().write("{\"mensaje\":\"Error simulado\"}");
            return;
        }
        chain.doFilter(req, res);
    }

    private int numero(String valor) {
        try { return valor == null ? 0 : Integer.parseInt(valor); } catch (NumberFormatException e) { return 0; }
    }
}
