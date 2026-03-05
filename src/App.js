import React, { useEffect, useState } from "react";
import "./App.css";
import ListaSimple from "./estructuras/ListaSimple";
import ListaDoble from "./estructuras/ListaDoble";
import ListaCircular from "./estructuras/ListaCircular";
import ListaCircularDoble from "./estructuras/ListaCircularDoble";

function App() {

  // Instancias de estructuras
  const [vehiculos] = useState(new ListaSimple());
  const [historial] = useState(new ListaDoble());
  const [destacados] = useState(new ListaCircular());
  const [inversionistas] = useState(new ListaCircularDoble());

  // Estados para mostrar en pantalla
  const [listaVehiculos, setListaVehiculos] = useState([]);
  const [listaHistorial, setListaHistorial] = useState([]);
  const [vehiculoDestacado, setVehiculoDestacado] = useState(null);

  // Cargar datos iniciales
  useEffect(() => {

    // Vehículos disponibles
    vehiculos.agregar({ id: 1, nombre: "Scooter" });
    vehiculos.agregar({ id: 2, nombre: "Bicicleta" });
    vehiculos.agregar({ id: 3, nombre: "Moto electrica" });

    // Lista circular de destacados
    destacados.agregar({ nombre: "Scooter" });
    destacados.agregar({ nombre: "Bicicleta" });
    destacados.agregar({ nombre: "Moto electrica" });

    // Inversionistas
    inversionistas.agregar({ nombre: "Andres" });
    inversionistas.agregar({ nombre: "Valentina" });
    inversionistas.agregar({ nombre: "Mateo" });

    setListaVehiculos(vehiculos.mostrar());
    setVehiculoDestacado(destacados.primero);

  }, []);

  // Rotar vehículo destacado cada 5 segundos
  useEffect(() => {

    if (!destacados.primero) return;

    const intervalo = setInterval(() => {
      setVehiculoDestacado(prev => prev.siguiente);
    }, 5000);

    return () => clearInterval(intervalo);

  }, [destacados]);

  // Función para alquilar
  const alquilarVehiculo = (id) => {

    const eliminado = vehiculos.eliminar(id);

    if (eliminado) {

      historial.agregar({
        ...eliminado,
        fecha: new Date().toLocaleString()
      });

      setListaVehiculos(vehiculos.mostrar());
      setListaHistorial(historial.mostrar());
    }
  };

  return (
  <div className="container">
    <h1>Sistema de Movilidad Urbana</h1>

    <div className="section">
      <h2>Vehículo Destacado</h2>
      <p><strong>{vehiculoDestacado?.valor.nombre}</strong></p>
      <small>Cambia automáticamente cada 5 segundos</small>
    </div>

    <div className="section">
      <h2>Vehículos Disponibles</h2>
      <ul>
        {listaVehiculos.map((v) => (
          <li key={v.id}>
            {v.nombre}
            <button onClick={() => alquilarVehiculo(v.id)}>
              Alquilar
            </button>
          </li>
        ))}
      </ul>
    </div>

    <div className="section">
      <h2>Historial de Alquileres</h2>
      {listaHistorial.length === 0 ? (
        <p>No hay alquileres aún</p>
      ) : (
        <ul>
          {listaHistorial.map((h, i) => (
            <li key={i}>
              {h.nombre} - {h.fecha}
            </li>
          ))}
        </ul>
      )}
    </div>

    <div className="section">
      <h2>Inversionistas Activos</h2>
      <ul>
        {inversionistas.mostrar().map((inv, i) => (
          <li key={i}>{inv.nombre}</li>
        ))}
      </ul>
    </div>
   </div>
  );
}

export default App;