import { NodoDoble } from './Nodos.js';

export class ListaDoble {
  constructor() {
    this.cabeza = null;
    this.cola = null;
  }

  agregar(registro) {
    const nuevoNodo = new NodoDoble(registro);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      nuevoNodo.anterior = this.cola;
      this.cola = nuevoNodo;
    }
  }

  obtenerArreglo() {
    const elementos = [];
    let actual = this.cabeza;
    while (actual) {
      elementos.push(actual.dato);
      actual = actual.siguiente;
    }
    return elementos;
  }
}