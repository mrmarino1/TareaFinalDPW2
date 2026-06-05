import React from "react";
import { Link } from "react-router-dom";
function Comprar() {
  return (
    <div className="container mt-2 mb-2">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white text-center py-3 rounded-top-4">
          <h3 className="mb-0">Formulario de Compra</h3>
        </div>

        <div className="card-body p-4">
          <form>
            <div className="mb-3">
              <div class="mb-3">
                <label htmlFor="nombreCompleto" className="form-label">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="nombreCompleto"
                />
              </div>
              <div class="mb-3">
                <label htmlFor="producto" className="form-label">
                  Producto
                </label>
                <input type="text" className="form-control" id="producto" />
              </div>
              <div class="mb-3">
                <label htmlFor="precio" className="form-label">
                  Precio
                </label>
                <input type="text" className="form-control" id="precio" />
              </div>
              <div class="mb-3">
                <label htmlFor="fecVenta" className="form-label">
                  Fecha de Venta
                </label>
                <input type="date" className="form-control" id="fecVenta" />
              </div>
              <div class="mb-3">
                <label htmlFor="ciudad" className="form-label">
                  Ciudad
                </label>
                <select id="ciudad" class="form-select" required>
                  <option selected disabled>
                    Selecciona tu ciudad
                  </option>
                  <option>La Paz</option>
                  <option>Cochabamba</option>
                  <option>Santa Cruz</option>
                  <option>Oruro</option>
                  <option>Potosí</option>
                  <option>Sucre</option>
                  <option>Tarija</option>
                  <option>Beni</option>
                  <option>Pando</option>
                </select>
              </div>
              <div class="mb-3">
                <label htmlFor="observaciones" className="form-label">
                  Observaciones
                </label>
                <textarea
                  class="form-control"
                  id="observaciones"
                  rows="4"
                  placeholder="Escribe tus observaciones o comentarios"
                ></textarea>
              </div>
              <div class="text-center">
                <button type="reset" class="btn btn-secondary px-4">
                  <Link to=".\">Cancelar</Link>
                </button>
                <button type="submit" class="btn btn-success px-4 me-2">
                  Aceptar
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Comprar;
