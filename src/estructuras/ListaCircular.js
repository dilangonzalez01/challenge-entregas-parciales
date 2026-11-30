import { NodoSimple } from './Nodos.js';

export class ListaCircular {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.actual = null;
  }

  agregar(medico) {
    const nuevoNodo = new NodoSimple(medico);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
      nuevoNodo.siguiente = this.cabeza;
      this.actual = this.cabeza;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
      this.cola.siguiente = this.cabeza;
    }
  }

  rotar() {
    if (this.actual) {
      this.actual = this.actual.siguiente;
    }
    return this.obtenerActual();
  }

  obtenerActual() {
    return this.actual ? this.actual.dato : null;
  }
}