// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CountriesList from "./components/Countries/CountriesList";
import CountryDetail from "./components/Countries/CountryDetail";
import CurrencyConverter from "./components/Currency/CurrencyConverter";
import MovieList from "./components/Movies/MovieList";
import MovieDetail from "./components/Movies/MovieDetail";

const App: React.FC = () => {
  return (
    <Router>
      <nav>
        <Link to="/countries">Countries</Link> |{" "}
        <Link to="/currency">Currency</Link> |{" "}
        <Link to="/movies">Movies</Link>
      </nav>
      <Routes>
        <Route path="/countries" element={<CountriesList />} />
        <Route path="/countries/:name" element={<CountryDetail />} />

        <Route path="/currency" element={<CurrencyConverter />} />

        <Route path="/movies" element={<MovieList />} />
        <Route path="/movies/:imdbID" element={<MovieDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
