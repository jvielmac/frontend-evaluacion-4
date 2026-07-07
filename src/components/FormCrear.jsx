import { useState, useEffect } from "react";


function FormCrear({ ventas, setVentas }) {
  const [nextId, setNextId] = useState(0);

  useEffect(function () {
    let maxId = 0;
    for (let i = 0; i < ventas.length; i += 1) {
      let idActual = ventas[i].id;
      if (idActual > maxId) {
        maxId = idActual;
      }
    }

    setNextId(maxId + 1);
  }, [ventas]);

  function manejarSubmit(evento) {
    setVentas([...ventas, {
      id: nextId,
      fecha: evento.target.fecha.value,
      total: evento.target.total.value,
      pagada: evento.target.pagada.checked,
      productos: evento.target.productos.value.split('\n'),
      cliente: {
        rut: evento.target.rutCliente.value,
        nombre: evento.target.nombreCliente.value,
      }
    }])

    evento.target.reset();
  }

  return (
    <>
      <div className="d-flex justify-content-between mb-3">
        <h2 className="mb-4">Crear Nueva Venta</h2>
        <form method="dialog">
          <button
            className="btn btn-close"
          ></button>
        </form>
      </div>

      <form method="dialog" onSubmit={manejarSubmit}>
        <div className="mb-2">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-control"
            name="fecha"
            id="formFecha"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Total</label>
          <input
            type="number"
            className="form-control"
            name="total" id="formTotal"
            required
            min="0"
          />
        </div>
        <div className="mb-2">
          <input
            type="checkbox"
            className="form-check-control me-2"
            name="pagada"
            id="formPagada"
          />
          <label className="form-check-label" htmlFor="formPagada">Venta pagada</label>
        </div>
        <div className="d-flex flex-column mb-2">
          <label className="form-label" htmlFor="formProductos">Productos (Un producto por linea)</label>
          <textarea name="productos" id="formProductos"></textarea>
        </div>
        <div className="mb-3">
          <h4>Cliente</h4>
          <div className="mb-2">
            <label className="form-label">Rut</label>
            <input
              type="text"
              className="form-control"
              name="rutCliente"
              id="formRutCliente"
              required
              pattern="[1-9][0-9]{6,7}-[0-9K]"
            />
          </div>
          <div className="mb-2">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              name="nombreCliente"
              id="formNombreCliente"
              required
            />
          </div>
        </div>

        <button className="btn btn-success">Agregar</button>
      </form>
    </>
  );
}

export default FormCrear;