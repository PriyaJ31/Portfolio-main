// Position (% of the box), delay in seconds
const symbols = [
  ["</>", 27, 0], ["{ }", 38, 1.4], ["✦", 20, 2.8], [";", 44, 4.2], ["=>", 31, 5.6], ["✧", 47, 3.5],
];

// The illustration floats, its laptop glows and code symbols rise from it
export const MagicCharacter = ({ src, alt }) => (
  <div className="magic-character">
    <span className="laptop-glow" aria-hidden="true" />
    <img className="banner-img" src={src} alt={alt} />
    {symbols.map(([symbol, left, delay]) => (
      <span key={symbol} className="magic-symbol" style={{ left: `${left}%`, animationDelay: `${delay}s` }} aria-hidden="true">
        {symbol}
      </span>
    ))}
  </div>
);
