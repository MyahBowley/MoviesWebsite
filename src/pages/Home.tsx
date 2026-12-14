import {useState} from "react"
import MovieCard from "../components/MovieCard"
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");

    const movies = [
        {id: 1, title: "John Wick", release_date: "2020"},
        {id: 2, title: "Terminator", release_date: "2020"},
        {id: 3, title: "The Matrix", release_date: "2020"},
        {id: 4, title: "Spider-Man", release_date: "2020"},
        {id: 5, title: "MLP", release_date: "2020"},
        {id: 6, title: "POTO", release_date: "2020"},
    ];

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