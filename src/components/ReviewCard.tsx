// Review component on Movie page

import "../css/ReviewCard.css";
import {getAllMovies, getMovieById} from "../services/api.js"

function ReviewCard({ review }) { // Accepting a movie object prop

    return(
        <div className="review-card">
            <div className="review-header">
                <h3 className="review-rating">
                    ★ {review.rating}/5
                </h3>

                <span className="review-author">
                    {/* {review.user.name} */}
                    {review.createdBy}
                </span>
            </div>

            <p className="review-description">
                {review.description}
            </p>
        </div>
    );
}

export default ReviewCard