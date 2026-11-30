export class NodoSimple {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

export class NodoDoble {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
    this.anterior = null;
  }
}