export interface SolicitudAdopcion {
    mascotaId: number;
    nombreCompleto: string;
    correo: string;
    motivo: string;
}

export interface ConfirmacionAdopcion {
    codigo: string;
}