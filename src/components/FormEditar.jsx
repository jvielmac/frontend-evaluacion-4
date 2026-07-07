import { useState, useEffect } from "react";


function FormEditar({ venta, ventas, setVentas }) {
  const [fecha, setFecha] = useState(venta.fecha);
  const [total, setTotal] = useState(venta.total);
  const [pagada, setPagada] = useState(venta.pagada);
  const [rutCliente, setRutCliente] = useState(venta.cliente.rut);
  const [nombreCliente, setNombreCliente] = useState(venta.cliente.nombre);

  function manejarSubmit(evento) {
    let ventaEditada = {
      id: venta.id,
      fecha: evento.target.fecha.value,
      total: evento.target.total.value,
      pagada: evento.target.pagada.checked,
      productos: evento.target.productos.value.split('\n'),
      cliente: {
        rut: evento.target.rutCliente.value,
        nombre: evento.target.nombreCliente.value,
      }
    };

    setVentas(ventas.map((v) => {
      if (v.id === ventaEditada.id) { return ventaEditada }
      return v;
    }));
  }

  return (
    <>
      <div className="d-flex justify-content-between mb-3">
        <h2 className="mb-4">Editar Venta</h2>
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
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Total</label>
          <input
            type="number"
            className="form-control"
            name="total"
            id="formTotal"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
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
            checked={pagada}
            onChange={(e) => setPagada(e.target.checked)}
          />
          <label className="form-check-label" for="formPagada">Venta pagada</label>
        </div>
        <div className="d-flex flex-column mb-2">
          <label className="form-label" for="formProductos">Productos (Un producto por linea)</label>
          <textarea name="productos" id="formProductos">{venta.productos.join('\n')}</textarea>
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
              value={rutCliente}
              onChange={(e) => setRutCliente(e.target.value)}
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
              value={nombreCliente}
              onChange={(e) => setNombreCliente(e.target.value)}
              required
            />
          </div>
        </div>

        <button className="btn btn-success">Editar</button>
      </form>
    </>
  );
}

export default FormEditar;