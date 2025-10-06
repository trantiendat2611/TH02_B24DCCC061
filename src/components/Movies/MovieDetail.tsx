import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface MovieDetailData {
  Title: string;
  Poster: string;
  Plot: string;
  Released: string;
}

const MovieDetail: React.FC = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState<MovieDetailData | null>(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${imdbID}&plot=full`)
      .then((res) => setMovie(res.data));
  }, [imdbID]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} width={150} />
      <p>{movie.Plot}</p>
      <p>Released: {movie.Released}</p>
    </div>
  );
};

export default MovieDetail;
