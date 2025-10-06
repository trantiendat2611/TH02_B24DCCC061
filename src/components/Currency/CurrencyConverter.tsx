import React, { useState, useEffect } from "react";
import axios from "axios";

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("VND");
  const [rate, setRate] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get(`https://open.er-api.com/v6/latest/${fromCurrency}`)
      .then((res) => setRate(res.data.rates[toCurrency]));
  }, [fromCurrency, toCurrency]);

  return (
    <div>
      <h2>Currency Converter</h2>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
      </select>
      to
      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        <option value="VND">VND</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>
      <p>
        {amount} {fromCurrency} ={" "}
        {rate ? (amount * rate).toFixed(2) : "Loading..."} {toCurrency}
      </p>
    </div>
  );
};

export default CurrencyConverter;
