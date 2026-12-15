import {useState, useEffect} from "react"

import {getAllMovies, getMovieById} from "../services/api.js"
import MovieCard from "../components/MovieCard"
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    // useState: We only want to fetch the movies once, not every time the component re-renders.
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true); // set to true because we start loading when the page loads

    // whatever is in the dependency array [], if its been changed since the last time we re-rendered, we'll run useEffect. Since it's empty, it only renders one time when this component is rendered.
    useEffect(() => {
        const loadAllMovies = async () => {
            try {
                const allMovies = await getAllMovies();
                setMovies(allMovies);
                console.log(movies);
            } catch (error) {
                console.log(error);
                setError("Failed to load movies...");
            }
            finally {
                setLoading(false); // no longer loading
            }
        }
        loadAllMovies()
    }, [])

    const handleSearch = (e) => {
        e.preventDefault() // Prevents default behavior to erase text in search bar when you click button
        alert(searchQuery)
        setSearchQuery("")
    };

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input 
                type="test" 
                placeholder="Search for movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                >
            </input>
            <button type="submit" className="search-button">Search</button>
        </form>

        <div className="movies-grid">
            {movies.map((movie) => (
                (
                    <MovieCard movie={movie} key={movie.id} />
                )
            ))}
        </div>
    </div>
}

export default Home