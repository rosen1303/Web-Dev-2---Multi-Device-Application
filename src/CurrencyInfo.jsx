import { currencies } from "./currencies";

/* Reusable component that displays the information about the selected currency */
export default function CurrencyInfo({ code }) {
  /* Finds the currency information using the currency code */
  const currency = currencies.find((c) => c.code === code);

  if (!currency) return null;

  return (
    <section className="panel currency-info">
      {/* Retrieves the corresponding flag from FlagCDN an API webstie  */}
      <img
        className="flag"
        src={`https://flagcdn.com/w160/${currency.code
          .slice(0, 2)
          .toLowerCase()}.png`}
        alt={`${currency.name} flag`}
      />

      <h2>{currency.name}</h2>

      <p className="currency-code">{currency.code}</p>

      <p>{currency.description}</p>

      <hr />

      <h3>Country or region</h3>
      <p>{currency.country}</p>

      <h3>Currency symbol</h3>
      <p>{currency.symbol}</p>

      <h3>Central bank</h3>
      <p>{currency.bank}</p>
    </section>
  );
}
