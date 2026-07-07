import { useState, useEffect } from "react";
import Venta from "./Venta";

function ListaVentas({ iconos, setFormulario, ventas, setVentas }) {
  return (
    <div className="row g-2">
      {ventas.map((v) => (
        <Venta
          key={v.id}
          venta={v}
          iconos={iconos}
          setFormulario={setFormulario}
          ventas={ventas}
          setVentas={setVentas}
        />
      ))}
    </div>
  );
}

export default ListaVentas;