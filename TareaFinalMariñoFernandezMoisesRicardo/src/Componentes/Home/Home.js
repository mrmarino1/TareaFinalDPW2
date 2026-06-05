import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CarrucelDeImagenes from "./Carrusel/Carrusel";
import "./Home.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faFutbol,
  faTrophy,
  faFlag,
  faChartColumn,
} from "@fortawesome/free-solid-svg-icons";

import Argentina from "./Imagenes/argentina.jpeg";
import Brasil from "./Imagenes/brasil.jpeg";
import Francia from "./Imagenes/francia.jpeg";
import Espana from "./Imagenes/espania.jpeg";

const Home = () => {
  const [selecciones, setSelecciones] = useState(0);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setSelecciones(48);
    setMensaje("Bienvenido a Mi Álbum del Mundial 2026");
  }, []);

  return (
    <div className="fondo">
      <CarrucelDeImagenes />

      <div className="container text-center mt-4">
        <h1 className="titulo-home">
          <FontAwesomeIcon icon={faFutbol} /> {mensaje}
        </h1>

        <p className="fs-5">
          Administra tu colección personal de figuritas y descubre información
          sobre las selecciones participantes.
        </p>

        <div className="alert alert-warning mt-4">
          <FontAwesomeIcon icon={faFlag} /> <strong>{selecciones}</strong>{" "}
          selecciones participarán en el Mundial 2026, siendo el primer Mundial
          con este número de equipos.
        </div>

        <div className="row mt-5">
          <div className="col-md-6 mb-4">
            <Link to="/coleccion" className="enlace">
              <div className="card p-3">
                <img
                  src={Francia}
                  alt="Francia"
                  className="img-fluid img-home"
                />
                <h5 className="mt-2">Francia</h5>
              </div>
            </Link>
          </div>

          <div className="col-md-6 mb-4">
            <Link to="/coleccion" className="enlace">
              <div className="card p-3">
                <img
                  src={Argentina}
                  alt="Argentina"
                  className="img-fluid img-home"
                />
                <h5 className="mt-2">Argentina</h5>
              </div>
            </Link>
          </div>

          <div className="col-md-6 mb-4">
            <Link to="/coleccion" className="enlace">
              <div className="card p-3">
                <img src={Brasil} alt="Brasil" className="img-fluid img-home" />
                <h5 className="mt-2">Brasil</h5>
              </div>
            </Link>
          </div>

          <div className="col-md-6 mb-4">
            <Link to="/coleccion" className="enlace">
              <div className="card p-3">
                <img src={Espana} alt="España" className="img-fluid img-home" />
                <h5 className="mt-2">España</h5>
              </div>
            </Link>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-md-6 mb-4">
            <div className="card shadow">
              <div className="card-body">
                <h4>
                  <FontAwesomeIcon icon={faTrophy} /> Dato Histórico
                </h4>

                <p>
                  Argentina ganó el Mundial de Qatar 2022 derrotando a Francia
                  en una de las finales más recordadas de la historia.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card shadow">
              <div className="card-body">
                <h4>
                  <FontAwesomeIcon icon={faChartColumn} /> Mundial 2026
                </h4>

                <p>
                  El Mundial 2026 será organizado conjuntamente por Estados
                  Unidos, México y Canadá, siendo la primera edición con 48
                  selecciones participantes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 mb-5">
          <Link to="/coleccion" className="btn btn-coleccion btn-lg me-3">
            Mi Colección
          </Link>

          <Link to="/estadisticas" className="btn btn-estadisticas btn-lg">
            Estadísticas
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
