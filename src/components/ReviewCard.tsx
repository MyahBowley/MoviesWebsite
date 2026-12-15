// Review component on Movie page

// import "../css/MovieCard.css";
import {getAllMovies, getMovieById} from "../services/api.js"

function ReviewCard({ review }) { // Accepting a movie object prop

    return(
        <div >
            <h2>{review.rating} / 5</h2>
            <p>{review.user.name}</p>
            <p>{review.description}</p>
        </div>
    );
}

export default ReviewCard