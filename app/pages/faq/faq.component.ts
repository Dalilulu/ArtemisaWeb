import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  standalone: true,
  template: `
    <section class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">FAQ</p>
      <h1 class="mt-4 font-serif text-5xl text-stone-950 dark:text-stone-50">Preguntas frecuentes</h1>

      <div class="mt-10 grid gap-4">
        @for (pregunta of preguntas; track pregunta.titulo) {
          <details class="group rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <summary class="cursor-pointer list-none font-serif text-2xl">{{ pregunta.titulo }}</summary>
            <p class="mt-4 leading-7 text-stone-600 dark:text-stone-300">{{ pregunta.respuesta }}</p>
          </details>
        }
      </div>
    </section>
  `
})
export class FaqComponent {
  readonly preguntas = [
    { titulo: '¿Las piezas son iguales?', respuesta: 'No exactamente. Cada pieza esta hecha a mano y puede variar ligeramente en color, forma o esmalte.' },
    { titulo: '¿Como se compra?', respuesta: 'La tienda esta preparada para enlazar cada producto con Stripe Payment Links cuando los tengas creados.' },
    { titulo: '¿Puedo pedir un regalo personalizado?', respuesta: 'Si. Puedes escribir por WhatsApp o por el formulario de contacto para revisar opciones.' },
    { titulo: '¿Como cuido la ceramica?', respuesta: 'Evita golpes fuertes, perfumes directos y guardala separada para proteger el esmalte.' }
  ];
}
