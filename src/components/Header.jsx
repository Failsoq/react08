import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
    <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Poppins:wght@400;700&display=swap');

          /* Contenedor Principal con gradiente y borde neón */
          .navbar-anime {
            background: linear-gradient(90deg, #121212 0%, #2c3e50 100%);
            border-bottom: 4px solid #ff4500; /* Naranja explosivo */
            font-family: 'Poppins', sans-serif;
            padding: 0.8rem 1rem;
            box-shadow: 0 5px 20px rgba(255, 69, 0, 0.4);
          }

          /* Estilo del Logo / Brand */
          .navbar-brand-aura img {
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.3));
          }

          .navbar-brand-aura:hover img {
            transform: scale(1.1) rotate(-5deg);
          }

          /* Links de navegación */
          .nav-link-anime {
            color: #ffffff !important;
            font-weight: 700;
            text-transform: uppercase;
            margin: 0 15px;
            position: relative;
            transition: color 0.3s;
          }

          .nav-link-anime::after {
            content: '';
            position: absolute;
            width: 0;
            height: 3px;
            bottom: -5px;
            left: 0;
            background-color: #ff4500;
            transition: width 0.3s;
          }

          .nav-link-anime:hover::after {
            width: 100%;
          }

          .nav-link-anime:hover {
            color: #ff4500 !important;
          }

          /* Input de búsqueda estilizado */
          .input-anime {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid #444;
            color: white !important;
            border-radius: 0;
            transition: all 0.3s;
          }

          .input-anime:focus {
            background: rgba(255, 255, 255, 0.2);
            border-color: #ff4500;
            box-shadow: 0 0 10px rgba(255, 69, 0, 0.5);
          }

          /* Botón de búsqueda con corte diagonal */
          .btn-anime-search {
            background-color: #ff4500;
            color: white;
            border: none;
            font-family: 'Bangers', cursive;
            font-size: 1.2rem;
            letter-spacing: 1px;
            padding: 5px 25px;
            clip-path: polygon(15% 0, 100% 0, 85% 100%, 0% 100%);
            transition: all 0.3s;
          }

          .btn-anime-search:hover {
            background-color: #ffffff;
            color: #ff4500;
            transform: skewX(-5deg);
          }

          /* Dropdown oscuro */
          .dropdown-menu-anime {
            background-color: #1a1a1a;
            border: 2px solid #ff4500;
            border-radius: 0;
          }

          .dropdown-item-anime {
            color: white;
            font-weight: bold;
          }

          .dropdown-item-anime:hover {
            background-color: #ff4500;
            color: black;
          }
        `}
      </style>

      <nav className="navbar navbar-expand-lg navbar-anime sticky-top">
        <div className="container-fluid">
          {/* Logo con efecto Aura */}
          <a className="navbar-brand navbar-brand-aura" href="/">
            <img 
              src="/logo.png" 
              alt="Anime Logo" 
              width={160} 
              className="d-inline-block align-text-top"
            />
          </a>

          <button 
            className="navbar-toggler border-0" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#animeNavbarContent"
            style={{ filter: 'invert(1)' }}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="animeNavbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to={"/personajes"} className="nav-link nav-link-anime active" href="#">Personajes</Link>
              </li>
              <li className="nav-item">
                <Link to={"/transformaciones"} className="nav-link nav-link-anime" href="#">Transformaciones</Link>
              </li>
              <li className="nav-item dropdown">
                <a 
                  className="nav-link nav-link-anime dropdown-toggle" 
                  href="#" 
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  Planetas
                </a>
                <ul className="dropdown-menu dropdown-menu-anime">
                
                  <li><a className="dropdown-item dropdown-item-anime" href="#">Namek</a></li>
                  <li><a className="dropdown-item dropdown-item-anime" href="#">Vegeta</a></li>
                  <li><a className="dropdown-item dropdown-item-anime" href="#">Tierra</a></li>
                </ul>
              </li>
            </ul>

            {/* Buscador */}
            <form className="d-flex" role="search">
              <input 
                className="form-control me-2 input-anime" 
                type="search" 
                placeholder="Buscar Ki..." 
                aria-label="Search" 
              />
              <button className="btn btn-anime-search" type="submit">
                SEARCH
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header