import { NodoSimple } from './Nodos.js';

export class ListaSimple {
  constructor() {
    this.cabeza = null;
    this.cola = null;
  }

  agregar(paciente) {
    const nuevoNodo = new NodoSimple(paciente);
    if (!this.cabeza) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }
  }

  atender() {
    if (!this.cabeza) return null;
    const atendido = this.cabeza.dato;
    this.cabeza = this.cabeza.siguiente;
    if (!this.cabeza) this.cola = null;
    return atendido;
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