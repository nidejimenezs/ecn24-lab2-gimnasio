import { Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ClaseGrupal } from '../models/clase-grupal';

@Component({
  selector: 'app-tarjeta-clase',
  imports: [NgTemplateOutlet],
  templateUrl: './tarjeta-clase.html',
  styleUrl: './tarjeta-clase.css'
})
export class TarjetaClaseComponent {
  clase = input.required<ClaseGrupal>();
  inscrita = input(false);
  limiteAlcanzado = input(false);

  inscribir = output<number>();
  cancelar = output<number>();
}
