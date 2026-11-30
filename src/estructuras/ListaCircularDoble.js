import { NodoDoble } from './Nodos.js';

export class ListaCircularDoble {
  constructor() {
    this.cabeza = null;
    this.cola = null;
  }

  agregar(miembro) {
    const nuevoNodo = new NodoDoble(miembro);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
      this.cabeza.siguiente = this.cabeza;
      this.cabeza.anterior = this.cabeza;
    } else {
      nuevoNodo.anterior = this.cola;
      nuevoNodo.siguiente = this.cabeza;
      this.cola.siguiente = nuevoNodo;
      this.cabeza.anterior = nuevoNodo;
      this.cola = nuevoNodo;
    }
  }

  obtenerArreglo() {
    if (!this.cabeza) return [];
    const elementos = [];
    let actual = this.cabeza;
    do {
      elementos.push(actual.dato);
      actual = actual.siguiente;
    } while (actual !== this.cabeza);
    return elementos;
  }
}