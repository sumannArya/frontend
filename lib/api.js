export async function fetchStocks() {
  const res = await fetch("http://localhost:5000/api/financial/stocks");
  return res.json();
}
