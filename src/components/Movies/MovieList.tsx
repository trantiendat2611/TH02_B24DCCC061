import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Movie {
  imdbID: string;
  Title: string;
  Poster: string;
  Year: string;
}

const MovieList: React.FC = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleSearch = () => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&s=${search}`)
      .then((res) => setMovies(res.data.Search));
  };

  return (
    <div>
      <h2>Movie Search</h2>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter movie name..."
      />
      <button onClick={handleSearch}>Search</button>

      <ul>
        {movies?.map((movie) => (
          <li key={movie.imdbID}>
            <img src={movie.Poster} alt={movie.Title} width={50} />
            <Link to={`/movies/${movie.imdbID}`}>{movie.Title} ({movie.Year})</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieList;
