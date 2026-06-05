import { useState, useEffect } from "react";
import "./Estadisticas.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faFutbol,
  faStar,
  faGlobe,
  faTrophy,
  faChartSimple,
} from "@fortawesome/free-solid-svg-icons";

const Estadisticas = () => {
  const [totalFiguritas] = useState(120);
  const [cromadas] = useState(28);
  const [selecciones] = useState(48);
  const [completado] = useState(65);
  const [colorTitulo, setColorTitulo] = useState(0);
  useEffect(() => {
    document.title = "Estadísticas Mundial 2026";

    const intervalo = setInterval(() => {
      setColorTitulo((prev) => (prev + 1) % 3);
    }, 1200);

    return () => clearInterval(intervalo);
  }, []);
  const coloresTitulo = ["titulo-verde", "titulo-azul", "titulo-rojo"];

  return (
    <div className="fondo-estadisticas">
      <div className="container py-4">
        <h1 className={`titulo-estadisticas ${coloresTitulo[colorTitulo]}`}>
          <FontAwesomeIcon icon={faChartSimple} /> Estadísticas Mundial 2026
        </h1>

        <div className="row mt-4">
          <div className="col-md-3 mb-4">
            <div className="card card-estadistica">
              <div className="card-body text-center">
                <FontAwesomeIcon
                  icon={faFutbol}
                  className="icono-estadistica"
                />
                <h2>{totalFiguritas}</h2>
                <p>Figuritas Totales</p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card card-estadistica">
              <div className="card-body text-center">
                <FontAwesomeIcon icon={faStar} className="icono-estadistica" />
                <h2>{cromadas}</h2>
                <p>Figuritas Cromadas</p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card card-estadistica">
              <div className="card-body text-center">
                <FontAwesomeIcon icon={faGlobe} className="icono-estadistica" />
                <h2>{selecciones}</h2>
                <p>Selecciones</p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card card-estadistica">
              <div className="card-body text-center">
                <FontAwesomeIcon
                  icon={faTrophy}
                  className="icono-estadistica"
                />
                <h2>{completado}%</h2>
                <p>Álbum Completo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de progreso */}

        <div className="card p-4 mb-5">
          <h3>Progreso del Álbum</h3>

          <div className="progress mt-3">
            <div
              className="progress-bar progress-bar-striped progress-bar-animated"
              role="progressbar"
              style={{ width: `${completado}%` }}
            >
              {completado}%
            </div>
          </div>
        </div>

        {/* Selecciones destacadas */}

        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card card-info">
              <div className="card-body">
                <h3>🏆 Selecciones Destacadas</h3>

                <ul className="lista-estadisticas">
                  <li>🇦🇷 Argentina - 15 figuritas</li>
                  <li>🇫🇷 Francia - 12 figuritas</li>
                  <li>🇧🇷 Brasil - 10 figuritas</li>
                  <li>🇪🇸 España - 9 figuritas</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Datos curiosos */}

          <div className="col-md-6 mb-4">
            <div className="card card-info">
              <div className="card-body">
                <h3>🌎 Datos Curiosos</h3>

                <ul className="lista-estadisticas">
                  <li>Primer Mundial con 48 selecciones.</li>
                  <li>Organizado por Estados Unidos, México y Canadá.</li>
                  <li>Argentina es la campeona vigente.</li>
                  <li>Se jugarán más partidos que nunca.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Top jugadores */}

        <div className="card mt-4 mb-5">
          <div className="card-body">
            <h3>⭐ Jugadores Más Populares</h3>

            <table className="table table-hover mt-3">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Jugador</th>
                  <th>Selección</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td>Lionel Messi</td>
                  <td>Argentina</td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>Kylian Mbappé</td>
                  <td>Francia</td>
                </tr>

                <tr>
                  <td>3</td>
                  <td>Neymar Jr.</td>
                  <td>Brasil</td>
                </tr>

                <tr>
                  <td>4</td>
                  <td>Lamine Yamal</td>
                  <td>España</td>
                </tr>

                <tr>
                  <td>5</td>
                  <td>Cristiano Ronaldo</td>
                  <td>Portugal</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;
