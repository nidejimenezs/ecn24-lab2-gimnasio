export interface Describible {
  descripcion(): string;
}

export abstract class Membresia implements Describible {
  static readonly PRECIO_CLASE = 3000;

  constructor(readonly nombre: string) {}

  abstract costoPorClase(): number;

  costoTotal(cantidadClases: number): number {
    return this.costoPorClase() * cantidadClases;
  }

  descripcion(): string {
    return `${this.nombre}: ₡${this.costoPorClase()} por clase`;
  }
}

export class MembresiaBasica extends Membresia {
  constructor() {
    super('Básica');
  }

  override costoPorClase(): number {
    return Membresia.PRECIO_CLASE;
  }
}

export class MembresiaEstudiante extends Membresia {
  constructor() {
    super('Estudiante');
  }

  override costoPorClase(): number {
    return Membresia.PRECIO_CLASE * 0.7;
  }
}

export class MembresiaPremium extends Membresia {
  constructor() {
    super('Premium');
  }

  override costoPorClase(): number {
    return 0;
  }

  override descripcion(): string {
    return 'Premium: clases ilimitadas';
  }
}
