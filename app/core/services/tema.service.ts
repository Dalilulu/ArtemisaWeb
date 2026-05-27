import { Injectable, signal } from '@angular/core';

type Tema = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class TemaService {
  readonly tema = signal<Tema>(this.obtenerTemaInicial());

  constructor() {
    this.aplicarTema(this.tema());
  }

  alternarTema(): void {
    const siguienteTema = this.tema() === 'dark' ? 'light' : 'dark';
    this.tema.set(siguienteTema);
    this.aplicarTema(siguienteTema);
  }

  private obtenerTemaInicial(): Tema {
    if (typeof localStorage === 'undefined') {
      return 'light';
    }

    return (localStorage.getItem('tema-artemisa') as Tema | null) ?? 'light';
  }

  private aplicarTema(tema: Tema): void {
    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.classList.toggle('dark', tema === 'dark');
    localStorage.setItem('tema-artemisa', tema);
  }
}
