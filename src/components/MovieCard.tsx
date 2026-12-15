import "../css/MovieCard.css";
import {getAllMovies, getMovieById} from "../services/api.js"
import { Link } from "react-router-dom";

function MovieCard({ movie }) { // Accepting a movie object prop

    function onFavouriteClick() {
        alert("clicked")
    }

    return(
    <Link to={`/movie/${movie.id}`}>    
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.imageUrl} alt={movie.title}/>
                <div className="movie-overlay">
                    <button className="favourite-btn" onClick={onFavouriteClick}>
                        ❤︎
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.releaseDate}</p>
                <p>RATING</p>
            </div>
        </div>
    </Link>
    );
}

export default MovieCard