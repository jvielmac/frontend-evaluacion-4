import { useState } from 'react';
import FormEditar from './formEditar';
import FormEliminar from './FormEliminar';

function Venta({ venta, iconos, setFormulario, ventas, setVentas }) {
  return (
    <div className="col-12 text-bg-primary mb-3">
      <div className="d-flex justify-content-between align-items-center px-2 py-1">
        <span className="fw-bold">{venta.id}</span>
        <div>
          <button
            className="btn btn-danger mx-2"
            onClick={() => setFormulario(
              <FormEliminar idEliminar={venta.id} ventas={ventas} setVentas={setVentas} />
            )}
            command="show-modal"
            commandfor="modalFormulario"
          ><img src={iconos.eliminar} alt="" /></button>

          <button
            className="btn btn-success"
            onClick={() => setFormulario(
              <FormEditar venta={venta} ventas={ventas} setVentas={setVentas} />
            )}
            command="show-modal"
            commandfor="modalFormulario"
          ><img src={iconos.editar} alt="" /></button>
        </div>
      </div>
      <table className="table table-sm table-primary table-striped-columns">
        <tbody>
          <tr>
            <th scope="row" className='w-25'>ID</th>
            <td>{venta.id}</td>
          </tr>
          <tr>
            <th scope="row">Fecha</th>
            <td>{venta.fecha}</td>
          </tr>
          <tr>
            <th scope="row">Total</th>
            <td>{venta.total}</td>
          </tr>
          <tr>
            <th scope="row">Pagada</th>
            <td>{`${venta.pagada}`}</td>
          </tr>
          <tr>
            <th scope="row">Productos</th>
            <td>{venta.productos.join(', ')}</td>
          </tr>
          <tr>
            <th scope="row">Rut Cliente</th>
            <td>{venta.cliente.rut}</td>
          </tr>
          <tr>
            <th scope="row">Nombre Cliente</th>
            <td>{venta.cliente.nombre}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Venta;