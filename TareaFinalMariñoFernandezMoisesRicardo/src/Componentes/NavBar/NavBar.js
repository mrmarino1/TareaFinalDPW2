import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./EstiloNav.css";
import icono from "./logo.jpeg";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <Navbar sticky="top" collapseOnSelect expand="md">
      <Container>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img className="logoTienda" src={icono} alt="Logo" />
          <h3 className="titulo m-2">
            <i className="fas fa-globe-americas mx-2"></i> Mundial 2026
          </h3>
        </Link>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav>
            <Link className="nav-link" to={"/"}>
              Inicio
            </Link>
            <Link className="nav-link" to={"/Coleccion"}>
              Mi Coleccion
            </Link>
            <Link className="nav-link" to={"/Estadisticas"}>
              Estadisticas
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
