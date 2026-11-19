export type TipoClase = 'funcional' | 'natacion' | 'yoga' | 'spinning';
export type Nivel = 'basico' | 'intermedio' | 'avanzado';

export interface ClaseGrupal {
  id: number;
  nombre: string;
  tipo: TipoClase;
  nivel: Nivel;
  instructor: string;
  dia: string;
  hora: string;
  cupoMaximo: number;
  inscritos: number;
}

export const clasesIniciales: ClaseGrupal[] = [
  { id: 1, nombre: 'Cross training',      tipo: 'funcional', nivel: 'avanzado',   instructor: 'Andrea Mora',   dia: 'Lunes',     hora: '06:00', cupoMaximo: 12, inscritos: 10 },
  { id: 2, nombre: 'Natación técnica',    tipo: 'natacion',  nivel: 'intermedio', instructor: 'Luis Rojas',    dia: 'Lunes',     hora: '17:00', cupoMaximo: 8,  inscritos: 8  },
  { id: 3, nombre: 'Yoga suave',          tipo: 'yoga',      nivel: 'basico',     instructor: 'María Vargas',  dia: 'Martes',    hora: '07:00', cupoMaximo: 15, inscritos: 4  },
  { id: 4, nombre: 'Spinning',            tipo: 'spinning',  nivel: 'intermedio', instructor: 'Carlos Solano', dia: 'Martes',    hora: '18:00', cupoMaximo: 20, inscritos: 19 },
  { id: 5, nombre: 'Funcional inicial',   tipo: 'funcional', nivel: 'basico',     instructor: 'Andrea Mora',   dia: 'Miércoles', hora: '06:00', cupoMaximo: 12, inscritos: 3  },
  { id: 6, nombre: 'Aquagym',             tipo: 'natacion',  nivel: 'basico',     instructor: 'Luis Rojas',    dia: 'Jueves',    hora: '09:00', cupoMaximo: 10, inscritos: 6  },
  { id: 7, nombre: 'Yoga flow',           tipo: 'yoga',      nivel: 'avanzado',   instructor: 'María Vargas',  dia: 'Viernes',   hora: '17:30', cupoMaximo: 15, inscritos: 15 },
  { id: 8, nombre: 'Spinning intervalos', tipo: 'spinning',  nivel: 'avanzado',   instructor: 'Carlos Solano', dia: 'Sábado',    hora: '08:00', cupoMaximo: 20, inscritos: 11 },
];
