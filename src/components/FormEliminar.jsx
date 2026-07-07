import { useState, useEffect } from "react";


function FormEliminar({ idEliminar, ventas, setVentas }) {
  function manejarSubmit(evento) {
    setVentas(ventas.filter(v => v.id !== idEliminar));
  }

  return (
    <>
      <div className="d-flex justify-content-between mb-4">
        <h2>Eliminar Venta</h2>
        <form method="dialog">
          <button
            className="btn btn-close"
          ></button>
        </form>
      </div>

      <div className="mb-4">
        <p>¿Eliminar la venta con id {idEliminar}?</p>
      </div>

      <form method="dialog" onSubmit={manejarSubmit}>
        <button className="btn btn-danger">Eliminar</button>
      </form>
    </>
  );
}

export default FormEliminar;