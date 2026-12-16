import { Component, computed, inject, input, signal, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MascotasApi } from '../../services/mascotas-api';
import { Mascota } from '../../models/mascota';
import { SolicitudAdopcion } from '../../models/solicitud-adopcion';
import { mensajeDeError } from '../../shared/mensaje-error';

@Component({
  selector: 'app-detalle-mascota',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    @if (mascota(); as mascotaActual) {
      <section class="detalle-mascota">
        <div class="detalle-mascota__imagen-wrap">
          <img
            class="detalle-mascota__imagen"
            [src]="imagenMascota(mascotaActual)"
            [alt]="'Fotografía de ' + mascotaActual.nombre"
          />
          <span class="detalle-mascota__estado">
            {{ mascotaActual.adoptada ? 'Ya encontró hogar' : 'Disponible para adoptar' }}
          </span>
        </div>

        <article class="detalle-mascota__informacion">
          <a class="detalle-mascota__volver" routerLink="/mascotas">← Volver a mascotas</a>
          <p class="detalle-mascota__etiqueta">{{ mascotaActual.especie }}</p>
          <h1 data-testid="detalle-nombre">{{ mascotaActual.nombre }}</h1>
          <p class="detalle-mascota__edad">🐾 {{ edadEnTexto(mascotaActual.edadMeses) }}</p>
          <p class="detalle-mascota__descripcion">{{ mascotaActual.descripcion }}</p>

          <div class="solicitud-adopcion">
            <div class="solicitud-adopcion__titulo">
              <span aria-hidden="true">🏡</span>
              <div>
                <p>¿Te enamoraste de {{ mascotaActual.nombre }}?</p>
                <h2>Solicita una adopción</h2>
              </div>
            </div>

            <form
              (ngSubmit)="enviarSolicitud(mascotaActual.id)"
              novalidate
              data-testid="formulario-adopcion"
            >
              <div class="campo">
                <label for="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  type="text"
                  data-testid="input-nombre"
                  placeholder="Ej. Laura Gómez"
                  [value]="nombre()"
                  (input)="nombre.set($any($event.target).value)"
                  required
                />
              </div>

              <div class="campo">
                <label for="correo">Correo electrónico</label>
                <input
                  id="correo"
                  type="email"
                  data-testid="input-correo"
                  placeholder="tu@correo.com"
                  [value]="correo()"
                  (input)="correo.set($any($event.target).value)"
                  required
                />
              </div>

              <div class="campo">
                <label for="motivo">Motivo de la adopción</label>
                <textarea
                  id="motivo"
                  data-testid="input-motivo"
                  placeholder="Cuéntanos por qué quieres darle un hogar a {{ mascotaActual.nombre }}"
                  [value]="motivo()"
                  (input)="motivo.set($any($event.target).value)"
                  required
                  rows="4"
                ></textarea>
              </div>

              <button
                class="boton solicitud-adopcion__boton"
                type="submit"
                [disabled]="formularioInvalido() || enviando()"
                data-testid="enviar-solicitud"
              >
                {{ enviando() ? 'Enviando solicitud...' : 'Enviar solicitud de adopción' }}
              </button>

              @if (errorSolicitud()) {
                <p class="mensaje mensaje--error" data-testid="mensaje-error">{{ errorSolicitud() }}</p>
              } @else if (solicitudEnviada()) {
                <p class="mensaje mensaje--exito" data-testid="solicitud-exitosa">
                  ¡Solicitud enviada! Nos pondremos en contacto contigo pronto.
                </p>
              }
            </form>
          </div>
        </article>
      </section>
    } @else if (noEncontrada()) {
      <section class="mensaje mensaje--error detalle-mascota__estado-vacio">
        <p data-testid="mascota-no-encontrada">Mascota no encontrada</p>
        <a class="boton" data-testid="volver-listado" routerLink="/mascotas">Volver al listado</a>
      </section>
    } @else if (error()) {
      <section class="mensaje mensaje--error detalle-mascota__estado-vacio">
        <p data-testid="mensaje-error">{{ error() }}</p>
        <a class="boton" data-testid="volver-listado" routerLink="/mascotas">Volver al listado</a>
      </section>
    } @else {
      <p class="mensaje" data-testid="cargando">Cargando mascota...</p>
    }
  `,
})
export class DetalleMascota implements OnChanges, OnInit {
  private readonly mascotasApi = inject(MascotasApi);

  readonly id = input.required<string>();
  readonly mascota = signal<Mascota | null>(null);
  readonly cargando = signal(true);
  readonly noEncontrada = signal(false);
  readonly error = signal<string | null>(null);

  readonly nombre = signal('');
  readonly correo = signal('');
  readonly motivo = signal('');
  readonly enviando = signal(false);
  readonly solicitudEnviada = signal(false);
  readonly errorSolicitud = signal<string | null>(null);

  readonly formularioInvalido = computed(() =>
    this.nombre().trim() === '' ||
    this.correo().trim() === '' ||
    this.motivo().trim() === ''
  );

  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.cargarMascota(Number(id));
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['id'] && this.id()) {
      this.cargarMascota(Number(this.id()));
    }
  }

  edadEnTexto(meses: number): string {
    if (meses < 12) return `${meses} meses`;
    const años = Math.floor(meses / 12);
    return `${años} ${años === 1 ? 'año' : 'años'}`;
  }

  imagenMascota(mascota: Mascota): string {
    if (mascota.especie.toLowerCase() === 'gato') {
      const gatos = [
        'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
      ];
      return gatos[(mascota.id - 1) % gatos.length];
    }

    const perros = [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=1000&q=85',
    ];
    return perros[(mascota.id - 1) % perros.length];
  }

  private cargarMascota(id: number): void {
    this.cargando.set(true);
    this.noEncontrada.set(false);
    this.error.set(null);
    this.mascota.set(null);

    this.mascotasApi.obtener(id).subscribe({
      next: (mascota) => {
        this.mascota.set(mascota);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        if (err.status === 404) {
          this.noEncontrada.set(true);
        } else {
          this.error.set(mensajeDeError(err));
        }
      },
    });
  }

  enviarSolicitud(mascotaId: number): void {
    if (this.formularioInvalido() || this.enviando()) return;

    const solicitud: SolicitudAdopcion = {
      mascotaId,
      nombreCompleto: this.nombre().trim(),
      correo: this.correo().trim(),
      motivo: this.motivo().trim(),
    };

    this.enviando.set(true);
    this.errorSolicitud.set(null);
    this.solicitudEnviada.set(false);

    this.mascotasApi.enviarSolicitud(solicitud).subscribe({
      next: () => {
        this.enviando.set(false);
        this.solicitudEnviada.set(true);
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        const mensajeServidor = err.error?.mensaje;
        this.errorSolicitud.set(mensajeServidor ?? mensajeDeError(err));
      },
    });
  }
}