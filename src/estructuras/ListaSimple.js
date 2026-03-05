class Nodo {
  constructor(valor) {
    this.valor = valor;      
    this.siguiente = null;   
  }
}

class ListaSimple {
  constructor() {
    this.primero = null;  
  }

  // Agregar al final
  agregar(valor) {
    const nuevo = new Nodo(valor);

    if (this.primero === null) {
      this.primero = nuevo;
      return;
    }

    let aux = this.primero;

    while (aux.siguiente !== null) {
      aux = aux.siguiente;
    }

    aux.siguiente = nuevo;
  }

  eliminar(id) {
    if (!this.primero) return null;

  
    if (this.primero.valor.id === id) {
      const eliminado = this.primero;
      this.primero = this.primero.siguiente;
      return eliminado.valor;
    }

    let actual = this.primero;

    while (
      actual.siguiente !== null &&
      actual.siguiente.valor.id !== id
    ) {
      actual = actual.siguiente;
    }

    if (actual.siguiente !== null) {
      const eliminado = actual.siguiente;
      actual.siguiente = actual.siguiente.siguiente;
      return eliminado.valor;
    }

    return null;
  }

  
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

export default ListaSimple;