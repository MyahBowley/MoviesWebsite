// const API_KEY = "";
const BASE_URL = "https://localhost:7126";
const ALL_MOVIES ="/api/movies";
// GetMovieById ="/api/movies/{id}";

export const getAllMovies = async () => {
    const response = await fetch(`${BASE_URL}${ALL_MOVIES}`);
    const data = await response.json();

    console.log(data);
    return data;
}

// CODE EXAMPLE FROM: Tech With Tim
// export const searchMovies = async (query) => {
//     const response = await fetch(
//         `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
//             query
//         )}`
//     );
//     const data = await response.json();
//     return data.results;
// }

export const getMovieById = async (id) => {
    const response = await fetch(`${BASE_URL}${ALL_MOVIES}/${id}`);
    const data = await response.json();
    return data;
}