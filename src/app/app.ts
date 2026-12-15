import { Component } from '@angular/core';
import { Horario } from './horario/horario';

@Component({
  selector: 'app-root',
  imports: [Horario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
