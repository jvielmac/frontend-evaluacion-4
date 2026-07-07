import { useState, useEffect } from 'react';
import iconoPencil from './assets/pencil.svg';
import iconoTrash from './assets/trash3.svg';
import './App.css';
import ListaVentas from './components/ListaVentas';
import FormCrear from './components/FormCrear';

function initCrud() {
  const ls = localStorage.getItem('crud-ventas');

  if (ls) {
    return JSON.parse(ls);
  }
  else {
    return [
      {
        id: 1001,
        fecha: "2026-06-30",
        total: 845000,
        pagada: true,
        productos: ["Notebook HP", "Mouse Inalámbrico", "Teclado USB"],
        cliente: {
          rut: "17888999-0",
          nombre: "Comercial Norte Ltda."
        }
      },
      {
        id: 1002,
        fecha: "2026-06-22",
        total: 1105000,
        pagada: true,
        productos: ["All-in-One Lenovo", "Teclado Logitech"],
        cliente: {
          rut: "19222333-2",
          nombre: "Comercial Sur Ltda."
        }
      }
    ];
  }
}

function App() {
  const [formulario, setFormulario] = useState(null);
  const [ventas, setVentas] = useState(initCrud());

  useEffect(function () {
    localStorage.setItem('crud-ventas', JSON.stringify(ventas));
  }, [ventas]);

  return (
    <>
      <div className="container mt-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
          <h1 className="fs-3">CRUD Registro de Ventas</h1>
          <button
            className="btn btn-success"
            onClick={() => setFormulario(
              <FormCrear ventas={ventas} setVentas={setVentas} />
            )}
            command="show-modal"
            commandfor="modalFormulario"
          >Agregar Venta</button>
        </div>

        <ListaVentas
          iconos={{ eliminar: iconoTrash, editar: iconoPencil }}
          setFormulario={setFormulario}
          ventas={ventas}
          setVentas={setVentas}
        />

        <dialog id="modalFormulario" className="shadow p-3">
          {formulario}
        </dialog>
      </div>
    </>
  );
}

export default App;
