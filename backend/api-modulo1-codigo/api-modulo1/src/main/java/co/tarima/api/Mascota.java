package co.tarima.api;

public class Mascota {
    private final int id;
    private final String nombre;
    private final String especie;
    private final int edadMeses;
    private final String descripcion;
    private final boolean adoptada;

    public Mascota(int id, String nombre, String especie, int edadMeses, String descripcion, boolean adoptada) {
        this.id = id;
        this.nombre = nombre;
        this.especie = especie;
        this.edadMeses = edadMeses;
        this.descripcion = descripcion;
        this.adoptada = adoptada;
    }

    public int getId() { return id; }
    public String getNombre() { return nombre; }
    public String getEspecie() { return especie; }
    public int getEdadMeses() { return edadMeses; }
    public String getDescripcion() { return descripcion; }
    public boolean isAdoptada() { return adoptada; }
}
