import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faUser,
  faLocationDot,
  faEnvelope,
  faPhone,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer class="footer pt-5 pb-4 ">
      <div class="container text-center text-md-start f1">
        <div className="row text-center text-md-start">
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5>MUNDIAL 2026</h5>
            <hr />
            <p>
              <FontAwesomeIcon icon={faHouse} /> Mi Álbum Mundial 2026
            </p>
            <p>
              <FontAwesomeIcon icon={faLocationDot} /> Estados Unidos, México y
              Canadá
            </p>
          </div>

          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5>NAVEGACIÓN</h5>
            <hr />
            <p>🏠 Inicio</p>
            <p>⚽ Mi Colección</p>
            <p>📊 Estadísticas</p>
          </div>

          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5>INFORMACIÓN</h5>
            <hr />
            <p>🏆 Mundial FIFA 2026</p>
            <p>⚽ Colección de figuritas</p>
            <p>🌎 48 selecciones</p>
          </div>

          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5>AUTOR</h5>
            <hr />
            <p>
              <FontAwesomeIcon icon={faUser} /> Mariño Fernandez Moises Ricardo
            </p>
            <p>
              <FontAwesomeIcon icon={faEnvelope} /> mrmarino@umsa.bo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
