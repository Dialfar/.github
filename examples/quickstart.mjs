// Three requests: your balance, one number, and an estimate. Node.js 18 or later; needs DIALFAR_API_KEY.
const API = "https://dialfar.com/api/v1";
const headers = { Authorization: `Bearer ${process.env.DIALFAR_API_KEY}` };

async function request(path, options = {}) {
  const res = await fetch(API + path, { ...options, headers: { ...headers, ...options.headers } });
  const body = await res.json();
  if (!res.ok) throw new Error(`${body.error.code}: ${body.error.message}`);
  return body.data;
}

const balance = await request("/balance");
console.log("Balance:", balance.balance);

const number = await request(`/numbers/lookup?${new URLSearchParams({ number: "+44 20 7946 0958" })}`);
console.log(number.formatted, number.reachableFromAbroad ? `$${number.rateUsdPerMinute}/min` : number.reason);

const estimate = await request("/estimates", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ calls: [{ countryOrNumber: "+44 20 7946 0958", minutes: 20 }, { countryOrNumber: "Japan", lineType: "mobile", minutes: 5 }] }),
});
console.log("Estimate:", estimate.totalEstimatedCostUsd, estimate.balanceCoversEstimate ? "(covered)" : `(short by $${estimate.shortfallUsd})`);
