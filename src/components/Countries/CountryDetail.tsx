import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface Country {
  name: { common: string };
  flags: { png: string };
  population: number;
  region: string;
}

const CountryDetail: React.FC = () => {
  const { name } = useParams();
  const [country, setCountry] = useState<Country | null>(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => setCountry(res.data[0]));
  }, [name]);

  if (!country) return <p>Loading...</p>;

  return (
    <div>
      <h2>{country.name.common}</h2>
      <img src={country.flags.png} alt={country.name.common} width={100} />
      <p>Population: {country.population}</p>
      <p>Region: {country.region}</p>
    </div>
  );
};

export default CountryDetail;
