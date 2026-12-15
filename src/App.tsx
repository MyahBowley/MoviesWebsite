import "./css/App.css";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import {Routes, Route} from "react-router-dom";
import NavBar from "./components/NavBar";
import Movie from "./pages/MovieDetail";

function App() {
  return (
    <div>
      <NavBar></NavBar>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}/> 
          <Route path="/favourites" element={<Favourites />}/>
          <Route path="/movie/:id" element={<Movie />}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
