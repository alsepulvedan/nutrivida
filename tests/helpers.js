// Utilidades para montar componentes React en el DOM real de Karma (Chrome).
import { act } from 'react';
import { createRoot } from 'react-dom/client';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

export function render(elemento) {
  const contenedor = document.createElement('div');
  document.body.appendChild(contenedor);
  const root = createRoot(contenedor);
  act(() => root.render(elemento));
  return {
    contenedor,
    rerender: (nuevo) => act(() => root.render(nuevo)),
    desmontar: () => {
      act(() => root.unmount());
      contenedor.remove();
    }
  };
}

// React escucha el evento "input"; hay que usar el setter nativo para que detecte el cambio.
export function escribir(elemento, valor) {
  const proto = elemento.tagName === 'TEXTAREA'
    ? HTMLTextAreaElement.prototype
    : elemento.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
  act(() => {
    setter.call(elemento, valor);
    elemento.dispatchEvent(new Event(elemento.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
  });
}

export function click(elemento) {
  act(() => {
    elemento.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
}

export function enviar(form) {
  act(() => {
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  });
}

export async function esperar() {
  await act(async () => {
    await Promise.resolve();
  });
}
