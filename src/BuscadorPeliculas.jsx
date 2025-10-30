import { useState } from "react"

export const BuscadorPeliculas = () => {
    const urlPel = 'https://api.themoviedb.org/3/search/movie'
    const apikey= 'c78a452ba0f4aa4a6e198cbc4b6ba8ed'
    const [busqueda, setBusqueda ] = useState('')
    const [peliculas, setPeliculas] = useState([])
    const handleInputChange= (e) =>{
        setBusqueda(e.target.value)
    }
    const HandleonSubmit = (e) =>{
        e.preventDefault()
        fetchPelicula()
    }

    const fetchPelicula = async () =>{
        try {
            const response=await fetch(`${urlPel}?query=${busqueda}&api_key=${apikey}`)
            const data = await response.json()
            setPeliculas(data.results || []);
        } catch (error) {
            console.error(error)
        }
    }
  return (
    <div className="container">
        <h1 className="title">Buscador de peliculas</h1>
        <form onSubmit={HandleonSubmit}>
            <input type="text" placeholder="escribe alguna pelicula"
            value={busqueda} onChange={handleInputChange}/>
            <button type="submit" className="search-button">Buscar</button>
        </form>
        <div className="movie-list">
            {peliculas.map((pelicula) => (
                <div key={pelicula.id} className="movie-card">
                    <img src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}/>
                    <h2>{pelicula.title}</h2>
                    <p>{pelicula.overview}</p>
                </div>
            ))}
        </div>
    </div>
  )
}
