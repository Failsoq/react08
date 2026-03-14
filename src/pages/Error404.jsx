import React from 'react'

const Error404 = () => {
  return (
    <>
      <style>
        {`
          .error-container {
            height: 100vh; /* Ocupa toda la altura de la pantalla */
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            background-color: #1a1a1a; /* Fondo oscuro anime */
            color: #ffffff;
            font-family: 'Bangers', cursive, sans-serif;
            text-align: center;
            overflow: hidden;
          }

          .error-code {
            font-size: clamp(8rem, 20vw, 15rem); /* Tamaño gigante responsivo */
            line-height: 1;
            margin: 0;
            color: #ff4500;
            text-shadow: 0 0 20px rgba(255, 69, 0, 0.8), 5px 5px 0px #fff;
            animation: glitch 1s infinite;
          }

          .error-message {
            font-size: 2rem;
            text-transform: uppercase;
            letter-spacing: 4px;
            margin-top: -10px;
            color: #fff;
          }

          .btn-back {
            margin-top: 30px;
            padding: 10px 30px;
            background-color: #ff4500;
            color: white;
            text-decoration: none;
            font-weight: bold;
            clip-path: polygon(10% 0, 100% 0, 90% 100%, 0% 100%);
            transition: transform 0.3s;
          }

          .btn-back:hover {
            transform: scale(1.1);
            background-color: white;
            color: #ff4500;
          }

          @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
            100% { transform: translate(0); }
          }
        `}
      </style>

      <div className="error-container">
        <h1 className="error-code">404</h1>
        <p className="error-message">¡Página no encontrada!</p>
        <p style={{fontFamily: 'sans-serif', opacity: 0.7}}>
          Parece que este camino ha sido borrado por un Villano.
        </p>
        <a href="/" className="btn-back">
          VOLVER AL INICIO
        </a>
      </div>
    </>
  )
}

export default Error404