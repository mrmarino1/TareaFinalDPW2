import React, { useState } from "react";
import { Link } from "react-router-dom";
/*Importa el componente Carousel de la librería react-bootstrap y Le asignamos un nombre local (DepBootStrapCarr)*/
import DepBootStrapCarr from "react-bootstrap/Carousel";

function Carrusel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <DepBootStrapCarr activeIndex={index} onSelect={handleSelect}>
      <DepBootStrapCarr.Item>
        <img
          className="w-25 d-inline-block img-fluid rounded mb-1"
          src={
            "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg"
          }
          alt="Escaners1"
        />
        <div class="card-body">
          <Link to="/comprar" className="btn btn-primary">
            Comprar
          </Link>
        </div>
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="w-25 d-inline-block img-fluid rounded mb-1"
          src={
            "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7280-2.jpg"
          }
          alt="Escaners2"
        />
        <div class="card-body">
          <Link to="/comprar" className="btn btn-primary">
            Comprar
          </Link>
        </div>
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="w-25 d-inline-block img-fluid rounded mb-1"
          src={"https://intecsa.com.bo/wp-content/uploads/2024/07/FI7600-2.jpg"}
          alt="Escaners3"
        />
        <div class="card-body">
          <Link to="/comprar" className="btn btn-primary">
            Comprar
          </Link>
        </div>
      </DepBootStrapCarr.Item>
    </DepBootStrapCarr>
  );
}

export default Carrusel;
