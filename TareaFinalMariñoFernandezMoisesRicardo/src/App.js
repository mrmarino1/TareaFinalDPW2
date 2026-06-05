import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import NavBar from "./Componentes/NavBar/NavBar";
import Home from "./Componentes/Home/Home";
import Footer from "./Componentes/Footer/Footer";
import Coleccion from "./Componentes/Coleccion/Coleccion.js";
import Estadisticas from "./Componentes/Estadisticas/Estadisticas.js";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Coleccion" element={<Coleccion />} />
          <Route path="/Estadisticas" element={<Estadisticas />} />

          {/*
          <Route path="/Pcescritorio" element={<PCescritorio />} />
          <Route path="/Impresoras" element={<Impresoras />} />
          <Route path="/contactos" element={<Contactanos />} />
          <Route path="/comprar" element={<Comprar />} />
          */}
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;
