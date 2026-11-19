import { Component, computed, signal } from '@angular/core';
import { ClaseGrupal, TipoClase, clasesIniciales } from '../models/clase-grupal';
import { Membresia, MembresiaBasica, MembresiaEstudiante, MembresiaPremium } from '../models/membresia';
import { TarjetaClaseComponent } from '../tarjeta-clase/tarjeta-clase';
import { ResumenInscripcionComponent } from '../resumen-inscripcion/resumen-inscripcion';

@Component({
  selector: 'app-horario',
  imports: [TarjetaClaseComponent, ResumenInscripcionComponent],
  templateUrl: './horario.html',
  styleUrl: './horario.css'
})
export class HorarioComponent {
  clases         = signal<ClaseGrupal[]>(clasesIniciales);
  tipo           = signal<TipoClase | 'todas'>('todas');
  busqueda       = signal<string>('');
  soloConCupo    = signal<boolean>(false);
  inscripciones  = signal<number[]>([]);

  membresias: Membresia[] = [
    new MembresiaBasica(),
    new MembresiaEstudiante(),
    new MembresiaPremium(),
  ];

  membresia = signal<Membresia>(this.membresias[0]);

  visibles = computed(() => {
    const t = this.tipo();
    const b = this.busqueda().toLowerCase().trim();
    const s = this.soloConCupo();
    return this.clases().filter(c =>
      (t === 'todas' || c.tipo === t) &&
      (b === '' || c.nombre.toLowerCase().includes(b) || c.instructor.toLowerCase().includes(b)) &&
      (!s || c.inscritos < c.cupoMaximo)
    );
  });

  misClases = computed(() => {
    const ids = this.inscripciones();
    return this.clases().filter(c => ids.includes(c.id));
  });

  llenas = computed(() =>
    this.clases().filter(c => c.inscritos === c.cupoMaximo).length
  );

  costoTotal = computed(() =>
    this.membresia().costoTotal(this.misClases().length)
  );

  limiteAlcanzado = computed(() =>
    this.inscripciones().length >= 4
  );

  inscribir(id: number): void {
    const clase = this.clases().find(c => c.id === id);
    if (!clase || clase.inscritos >= clase.cupoMaximo || this.inscripciones().includes(id) || this.limiteAlcanzado()) return;
    this.clases.update(lista => lista.map(c => c.id === id ? { ...c, inscritos: c.inscritos + 1 } : c));
    this.inscripciones.update(ids => [...ids, id]);
  }

  cancelar(id: number): void {
    const clase = this.clases().find(c => c.id === id);
    if (!clase || !this.inscripciones().includes(id)) return;
    this.clases.update(lista => lista.map(c => c.id === id ? { ...c, inscritos: c.inscritos - 1 } : c));
    this.inscripciones.update(ids => ids.filter(i => i !== id));
  }

  cambiarMembresia(m: Membresia): void {
    this.membresia.set(m);
  }

  readonly tiposFiltro: Array<TipoClase | 'todas'> = ['todas', 'funcional', 'natacion', 'yoga', 'spinning'];

  readonly etiquetasTipo: Record<string, string> = {
    todas: 'Todas',
    funcional: 'Funcional',
    natacion: 'Natación',
    yoga: 'Yoga',
    spinning: 'Spinning',
  };
}
