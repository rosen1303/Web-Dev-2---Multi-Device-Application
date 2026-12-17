import express from "express";
import { fileURLToPath } from "node:url";

/* Creates the Express server and enables JSON request processing */
const app = express();
app.use(express.json());

/* List of all supported currencies accepted by the server */
const currencies = new Set([
  "GBP",
  "EUR",
  "USD",
  "JPY",
  "CHF",
  "CAD",
  "AUD",
  "NZD",
  "PLN",
  "SEK",
  "NOK",
  "DKK",
  "INR",
  "CNY",
]);

/* Receives currency conversion requests from the frontend */
app.post("/api/convert", async (req, res) => {
  const { amount, from, to } = req.body ?? {};

  /* Validates the amount and selected currencies before the  processing */
  if (
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1e9 ||
    !currencies.has(from) ||
    !currencies.has(to)
  )
    return res
      .status(400)
      .json({
        error: "Enter a valid positive amount and supported currencies.",
      });

  try {
    /* Uses a rate of 1 when both selected currencies are the same such as GBP to GBP */
    let rate = 1,
      date = "Not applicable (same currency)";

    if (from !== to) {
      /* Retrieves the latest exchange rate from the Frankfurter API
         with a maximum waiting time of 10 seconds */
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`,
        { signal: AbortSignal.timeout(10000) },
      );
      if (!response.ok) throw new Error("Rate unavailable");
      const data = await response.json();
      rate = data.rates?.[to];
      date = data.date;
      if (!Number.isFinite(rate) || rate <= 0) throw new Error("Invalid rate");
    }

    /* Calculates the converted amount and returns the result to the frontend */
    res.json({ amount, from, to, rate, date, converted: amount * rate });
  } catch {
    /* Returns an error message if the exchange rate cannot be retrieved in case of no internet connection*/
    res
      .status(502)
      .json({
        error:
          "Exchange rates are unavailable. Check your connection and try again.",
      });
  }
});

/* Serves the production build and starts the server on port 3001 */
app.use(express.static(fileURLToPath(new URL("../dist", import.meta.url))));
app.listen(3001, () =>
  console.log("ExchangeRate server: http://localhost:3001"),
);
