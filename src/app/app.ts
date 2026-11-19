import { Component } from '@angular/core';
import { HorarioComponent } from './horario/horario';

@Component({
  selector: 'app-root',
  imports: [HorarioComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
