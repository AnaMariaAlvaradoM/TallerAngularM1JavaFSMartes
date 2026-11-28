package co.tarima.api;

public class Evento {
    private final int id;
    private final String nombre;
    private final String categoria;
    private final String fecha;
    private final String lugar;
    private final int precio;
    private int cuposDisponibles;
    private final String descripcion;

    public Evento(int id, String nombre, String categoria, String fecha, String lugar,
                  int precio, int cuposDisponibles, String descripcion) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.fecha = fecha;
        this.lugar = lugar;
        this.precio = precio;
        this.cuposDisponibles = cuposDisponibles;
        this.descripcion = descripcion;
    }

    public int getId() { return id; }
    public String getNombre() { return nombre; }
    public String getCategoria() { return categoria; }
    public String getFecha() { return fecha; }
    public String getLugar() { return lugar; }
    public int getPrecio() { return precio; }
    public int getCuposDisponibles() { return cuposDisponibles; }
    public String getDescripcion() { return descripcion; }

    public void descontarCupos(int cantidad) { this.cuposDisponibles -= cantidad; }
}
