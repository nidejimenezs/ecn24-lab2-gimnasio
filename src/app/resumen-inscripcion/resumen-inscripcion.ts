import { Component, computed, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ClaseGrupal } from '../models/clase-grupal';
import { Membresia } from '../models/membresia';

@Component({
  selector: 'app-resumen-inscripcion',
  imports: [NgTemplateOutlet],
  templateUrl: './resumen-inscripcion.html',
  styleUrl: './resumen-inscripcion.css'
})
export class ResumenInscripcionComponent {
  membresias = input.required<Membresia[]>();
  membresia  = input.required<Membresia>();
  misClases  = input.required<ClaseGrupal[]>();
  costoTotal = input.required<number>();

  cambiarMembresia = output<Membresia>();

  clasesManana = computed(() => this.misClases().filter(c => c.hora < '12:00'));
  clasesTarde  = computed(() => this.misClases().filter(c => c.hora >= '12:00'));
}
