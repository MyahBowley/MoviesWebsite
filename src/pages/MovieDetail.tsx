import "../css/MovieDetails.css";
import "../css/ReviewCard.css";
// import Detail from "../components/Detail.js"
import ReviewCard from "../components/ReviewCard.tsx"
import { useParams } from "react-router-dom";
import {getMovieById} from "../services/api.js"
import { useState, useEffect } from "react";

function MovieDetail() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const loadMovie = async () => {
            const data = await getMovieById(id);
            setMovie(data);
        };

        loadMovie();
    }, [id]);

    if (!movie) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <div className="two-column-grid">
            <div>
                <h1>{movie.title}</h1>

                <br />
                <p>{movie.description}</p>

                <br />

                <p><strong>Movie Id: </strong>{movie.id}</p>
                <p><strong>Critic Rating: </strong> /5</p>
                <p><strong>Release Date: </strong>{movie.releaseDate}</p>
                <p><strong>Runtime: </strong>{movie.runtime} minutes</p>
                <p><strong>Genre: </strong>{movie.genre.title}</p>

                <br />
                <button className="favourite-btn">
                    Favourite ❤︎
                </button>
        
            </div>

            <div>
                <img
                src={movie.imageUrl}
                alt={movie.title}
                width="400"
                />
            </div>
        </div>


        <div className="reviews-section">
            <h2>Reviews</h2>

                {movie.reviews?.length > 0 ? (
                    movie.reviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                        />
                    ))
                ) : (
                    <p>No reviews available.</p>
                )}
        </div>

        </div>
    );
}


export default MovieDetail