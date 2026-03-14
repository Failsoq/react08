// zona de importacion
import React, { useEffect, useState } from 'react'
const API = 'https://dragonball-api.com/api/characters?page=1&limit=100';
const Personajes = () => {
  // Zona de la logica
    const [datos, setDatos] = useState([]); // Para los datos
    const [loading, setLoading] = useState(true); // Para la carga
    const [error, setError] = useState(null); // Para el error

    const getDatos = async () => {
        try {
            const response = await fetch(API);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            //console.log(data)
            setDatos(data.items);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    
    useEffect(() => {
        getDatos();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }

  return (
    <>
    <style>
        {`
          .anime-bg {
            background-color: #0d0d0d;
            min-height: 100vh;
            color: white;
            padding-bottom: 50px;
          }

          .section-title {
            font-family: 'Bangers', cursive;
            font-size: 3rem;
            color: #ff4500;
            text-shadow: 2px 2px 0px #fff;
            letter-spacing: 2px;
          }

          /* Card Estilo Coleccionable */
          .anime-card {
            background: #1a1a1a;
            border: 2px solid #333;
            border-radius: 0;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
            box-shadow: 0 10px 20px rgba(0,0,0,0.5);
          }

          .anime-card:hover {
            transform: translateY(-10px) scale(1.02);
            border-color: #ff4500;
            box-shadow: 0 0 25px rgba(255, 69, 0, 0.6);
          }

          /* Contenedor de la Imagen */
          .card-header-anime {
            background: radial-gradient(circle, #333 0%, #000 100%);
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 3px solid #ff4500;
          }

          .img-character {
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.2));
            transition: transform 0.3s ease;
            object-fit: contain;
          }

          .anime-card:hover .img-character {
            transform: scale(1.1);
            filter: drop-shadow(0 0 15px #ff4500);
          }

          /* Textos de la Card */
          .char-name {
            font-family: 'Bangers', cursive;
            color: #ff4500;
            font-size: 1.8rem;
            margin-bottom: 0;
          }

          .ki-badge {
            display: inline-block;
            background: #ff4500;
            color: black;
            font-weight: bold;
            padding: 2px 10px;
            transform: skewX(-15deg);
            margin-bottom: 10px;
          }

          .race-text {
            text-transform: uppercase;
            font-size: 0.9rem;
            letter-spacing: 2px;
            color: #aaa;
          }

          /* Botones tipo Anime */
          .btn-anime-card {
            border-radius: 0;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 0.8rem;
            transition: 0.3s;
          }

          .btn-detail {
            border: 2px solid #ff4500;
            color: #ff4500;
          }

          .btn-detail:hover {
            background: #ff4500;
            color: white;
          }
        `}
      </style>

      <div className='anime-bg'>
        <div className='container text-center'>
          <h4 className='section-title py-5'>
            {datos.length} Guerreros Z Disponibles
          </h4>

          <div className='row'>
            {datos.map((item, index) => (
              <div className='col-sm-6 col-md-4 col-lg-3 mb-5' key={index}>
                <div className='card h-100 anime-card'>
                  
                  <div className='card-header-anime'>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="img-character"
                      width="auto" 
                      height={250} 
                    />
                  </div>

                  <div className='card-body text-center'>
                    <h3 className='char-name'>{item.name}</h3>
                    <div className='ki-badge'>KI: {item.ki}</div>
                    <h4 className='race-text'>{item.race}</h4>
                    
                    <hr style={{borderColor: '#ff4500', opacity: 0.5}} />
                    
                    <div className='d-flex justify-content-center gap-2'>
                      <button className='btn btn-anime-card btn-detail flex-grow-1'>
                        Detalle
                      </button>
                      <button className='btn btn-anime-card btn-outline-light flex-grow-1'>
                        Modal
                      </button>
                    </div>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Personajes