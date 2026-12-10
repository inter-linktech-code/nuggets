
import "./TradeTicker.css";

const tradeItems = [
  "GOLD DORÉ",
  "BULLION",
  "ALLUVIAL GOLD",
  "TANZANITE",
  "EMERALDS",
  "RUBIES",
  "SAPPHIRES",
  "WOOD CARVINGS",
  "WOVEN BASKETS",
];

export default function TradeTicker() {
  return (
    <section className="trade-ticker" aria-label="TerraLink trade offerings">
      <div className="trade-ticker-track">
        {[0, 1, 2, 3].map((copy) => (
          <div className="trade-ticker-group" key={copy} aria-hidden={copy !== 0}>
            {tradeItems.map((item, index) => (
              <span className="trade-ticker-item" key={`${copy}-${index}`}>
                {item}
                <span className="trade-ticker-separator">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
