class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.siguiente = null;
    this.anterior = null;
  }
}

class ListaCircularDoble {
  constructor() {
    this.primero = null;
  }

  agregar(valor) {
    const nuevo = new Nodo(valor);

    // Si está vacía
    if (!this.primero) {
      this.primero = nuevo;
      nuevo.siguiente = nuevo;
      nuevo.anterior = nuevo;
      return;
    }

    // El último es el anterior del primero
    let ultimo = this.primero.anterior;

    ultimo.siguiente = nuevo;
    nuevo.anterior = ultimo;

    nuevo.siguiente = this.primero;
    this.primero.anterior = nuevo;
  }

  mostrar() {
    let datos = [];

    if (!this.primero) return datos;

    let aux = this.primero;

    do {
      datos.push(aux.valor);
      aux = aux.siguiente;
    } while (aux !== this.primero);

    return datos;
  }
}

export default ListaCircularDoble;