class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.siguiente = null;
    this.anterior = null;
  }
}

class ListaDoble {
  constructor() {
    this.primero = null;
    this.ultimo = null;
  }

  // Agregar al final
  agregar(valor) {
    const nuevo = new Nodo(valor);

    if (!this.primero) {
      this.primero = this.ultimo = nuevo;
      return;
    }

    this.ultimo.siguiente = nuevo;
    nuevo.anterior = this.ultimo;
    this.ultimo = nuevo;
  }

  // Mostrar todos
  mostrar() {
    let datos = [];
    let aux = this.primero;

    while (aux !== null) {
      datos.push(aux.valor);
      aux = aux.siguiente;
    }

    return datos;
  }
}

export default ListaDoble;