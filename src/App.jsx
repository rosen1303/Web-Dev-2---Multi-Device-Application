import { useState, useEffect } from "react";
import { currencies } from "./currencies";
import CurrencyInfo from "./CurrencyInfo";

/* Formating the converted amounts by using the correct currency symbol */
const money = (value, currency) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
  }).format(value);

export default function App() {
  /* Stores the amount and currencies selected by the user */
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("GBP");
  const [to, setTo] = useState("EUR");

  /* Stores conversion results application status */
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  /* Retrieves the saved theme preference or it could use dark mode by default */
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  });

  /* Updates the website theme and saves the preference in local storage */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* Sends the selected currencies and amount to the back-end
     and receives the calculated conversion result */
  async function convert(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setBusy(true);

    try {
      /* Sends a POST request to the Express server */
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount), from, to }),
      });

      /* Reads the response and checks for server errors */
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setResult(data);

      /* Stores the latest conversion and limits the history to 10 results, no more thanthat */
      setHistory((old) => [data, ...old].slice(0, 10));
    } catch (e) {
      /* Handles connection problems and displays an error message if present */
      setError(
        e.message === "Failed to fetch"
          ? "Cannot connect to the server. Please try again."
          : e.message,
      );
    } finally {
      /* Enables the conversion controls again after the request finishes */
      setBusy(false);
    }
  }

  /* Updates the selected value and clears previous results and errors */
  function change(setter, value) {
    setter(value);
    setResult(null);
    setError("");
  }

  return (
    <>
      {/* Website header */}
      <header>
        <div className="brand">
          <span className="logo">⇄</span> ExchangeRate
        </div>

        {/* Allows the user to switch between light and dark mode */}
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
        </button>
      </header>

      <main>
        {/* Introduction to the application */}
        <section className="intro">
          <p className="eyebrow">Currency Converter</p>
          <h1>ExchangeRate By Ross</h1>
          <p>
            Calculate currency values using the latest available exchange rates.
          </p>
        </section>

        {/* Main layout containing the calculator and currency information */}
        <div className="layout">

          {/* Displays information about the selected currency */}
          <CurrencyInfo code={from} />

          {/* Main currency converter section */}
          <section className="panel converter-panel">
            <h2>Currency converter</h2>

            <form onSubmit={convert}>
              <label htmlFor="amount">Amount</label>

              {/* Restricts the amount to a positive number */}
              <input
                id="amount"
                type="number"
                min="0.01"
                max="1000000000"
                step="any"
                required
                value={amount}
                disabled={busy}
                onChange={(e) => change(setAmount, e.target.value)}
              />

              <div className="currencies">
                <div>
                  <label htmlFor="from">From</label>

                  {/* Generates currency options using the currency data file */}
                  <select
                    id="from"
                    value={from}
                    disabled={busy}
                    onChange={(e) => change(setFrom, e.target.value)}
                  >
                    {currencies.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} - {c.code}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Swaps the selected source and target currencies */}
                <button
                  className="swap"
                  type="button"
                  aria-label="Swap currencies"
                  disabled={busy}
                  onClick={() => {
                    setFrom(to);
                    setTo(from);
                    setResult(null);
                    setError("");
                  }}
                >
                  ⇄
                </button>

                <div>
                  <label htmlFor="to">To</label>
                  <select
                    id="to"
                    value={to}
                    disabled={busy}
                    onChange={(e) => change(setTo, e.target.value)}
                  >
                    {currencies.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} - {c.code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Prevents repeated conversion requests while processing is undergoing */}
              <button className="primary" disabled={busy}>
                {busy ? "Converting…" : "Convert currency"}
              </button>
            </form>

            {/* Displays the conversion result, exchange rate, date or error message */}
            <div className="result" aria-live="polite">
              {error ? (
                <p role="alert" className="error">
                  {error}
                </p>
              ) : result ? (
                <>
                  <small>Converted amount</small>
                  <strong>{money(result.converted, result.to)}</strong>
                  <p>
                    1 {result.from} = {result.rate.toFixed(4)} {result.to}
                  </p>
                  <small>Rate date: {result.date}</small>
                </>
              ) : (
                <p>Your conversion will appear here.</p>
              )}
            </div>

            {/* Allows users to quickly select popular currency pairs for quick navigation-selection */}
            <section className="popular-pairs">
              <h3>Quick currency selection</h3>

              <div className="pair-buttons">
                {[
                  ["EUR", "USD"],
                  ["GBP", "USD"],
                  ["GBP", "EUR"],
                  ["USD", "JPY"],
                  ["AUD", "USD"],
                  ["USD", "CHF"],
                ].map(([base, target]) => (
                  <button
                    key={`${base}-${target}`}
                    className="secondary"
                    disabled={busy}
                    onClick={() => {
                      setFrom(base);
                      setTo(target);
                      setResult(null);
                      setError("");
                    }}
                  >
                    {base} / {target}
                  </button>
                ))}
              </div>
            </section>
          </section>

          {/* Shows information about the selected target currency */}
          <CurrencyInfo code={to} />
        </div>

        {/* Shows recent conversions and allows users to manage their history */}
        <section className="panel">
          <div className="sectionhead">
            <h2>Recent conversions</h2>

            {/* Clears the entire conversion history */}
            <button
              className="secondary"
              disabled={!history.length}
              onClick={() => setHistory([])}
            >
              Clear
            </button>
          </div>

          {/* Displays previous conversions when history is available */}
          {history.length ? (
            <ul>
              {history.map((item, i) => (
                <li key={i}>
                  <div>
                    <b>
                      {item.from} → {item.to}
                    </b>
                    <small>{money(item.amount, item.from)}</small>
                  </div>

                  <div className="history-actions">
                    <b>{money(item.converted, item.to)}</b>

                    {/* Removes an individual conversion from the history */}
                    <button
                      className="delete"
                      aria-label="Delete conversion"
                      onClick={() =>
                        setHistory((old) =>
                          old.filter((_, index) => index !== i),
                        )
                      }
                    >
                      ×
                    </button>
                  </div>{" "}
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">
              No conversions yet. Your recent results will appear here.
            </p>
          )}

          <p className="note">
            History is kept for this browser session until the page is
            refreshed.
          </p>
        </section>
      </main>

      {/* Explains the limitations and academic purpose of the application */}
      <footer>
        These reference exchange rates may be different from bank rates.
        This application was developed for an assignment and its just a 
        showcase of how application should work.
      </footer>
    </>
  );
}
