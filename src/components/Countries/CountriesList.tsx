import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Country {
  name: { common: string };
  flags: { png: string };
  population: number;
  region: string;
}

const CountriesList: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://restcountries.com/v3.1/all?fields=name,flags,population,region")
      .then((res) => setCountries(res.data));
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Countries</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((country) => (
          <li key={country.name.common}>
            <img src={country.flags.png} alt={country.name.common} width={30} />
            <Link to={`/countries/${country.name.common}`}>{country.name.common}</Link>
            – Population: {country.population}, Region: {country.region}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CountriesList;
