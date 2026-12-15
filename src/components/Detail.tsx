// Details component on Movie Page

// import "../css/MovieCard.css";
import {getAllMovies, getMovieById} from "../services/api.js"

function Detail({ movie }) { // Accepting a movie object prop

    return(
        <>
            <div className="movie-poster">
                <img src={movie.imageUrl} alt={movie.title}/>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>ID: {movie.id}</p>
                <p>{movie.description}</p>
                <p>{movie.releaseDate}</p>
                <p>{movie.runtime}</p>
                <p>{movie.genre}</p>
            </div>
        </>
    );
}

export default Detail