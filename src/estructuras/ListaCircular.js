class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.siguiente = null;
  }
}

class ListaCircular {
  constructor() {
    this.primero = null;
  }

  agregar(valor) {
    const nuevo = new Nodo(valor);

    // Si la lista está vacía
    if (!this.primero) {
      this.primero = nuevo;
      nuevo.siguiente = this.primero; // se apunta a sí mismo
      return;
    }

    let aux = this.primero;

    // Buscar el último (el que apunta al primero)
    while (aux.siguiente !== this.primero) {
      aux = aux.siguiente;
    }

    aux.siguiente = nuevo;
    nuevo.siguiente = this.primero;
  }
}

export default ListaCircular;