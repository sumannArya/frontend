"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [stocks, setStocks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("useEffect running...");

    fetch("http://localhost:5000/api/financial/stocks")
      .then((res) => {
        console.log("Response:", res);
        return res.json();
      })
      .then((json) => {
        console.log("JSON:", json);
        setStocks(json.data || []);
      })
      .catch((err) => {
        console.error("FETCH ERROR:", err);
        setError(err.message);
      });
  }, []);

 return (
  <main className="p-6">
    <h1 className="text-2xl font-bold mb-4">
      Financial Dashboard
    </h1>

    {stocks.length === 0 && (
      <p>No stock data loaded</p>
    )}

    <ul className="space-y-2">
      {stocks.map((stock, index) => (
        <li
          key={index}
          className="bg-gray-100 p-3 rounded"
        >
          <p><strong>Symbol:</strong> {stock.symbol}</p>
          <p><strong>Price:</strong> {stock.value}</p>
          <p><strong>Volume:</strong> {stock.volume}</p>
          <p className="text-sm text-gray-500">
            {stock.timestamp}
          </p>
        </li>
      ))}
    </ul>
  </main>
);
}
