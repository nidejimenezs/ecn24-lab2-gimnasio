import { Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ClaseGrupal } from '../models/clase-grupal';

@Component({
  selector: 'app-tarjeta-clase',
  imports: [NgTemplateOutlet],
  templateUrl: './tarjeta-clase.html',
  styleUrl: './tarjeta-clase.css'
})
export class TarjetaClase {
  clase = input.required<ClaseGrupal>();
  inscrito = input(false);
  limiteAlcanzado = input(false);

  inscribir = output<number>();
  cancelar = output<number>();
}
