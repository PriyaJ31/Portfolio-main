// Blossom petals drifting down the hero. Each gets its own position and timing.
const petals = [
  [4, 11, 0], [13, 15, 6], [22, 13, 2], [31, 17, 9], [42, 12, 4], [51, 16, 12],
  [60, 14, 1], [69, 18, 7], [77, 12, 10], [85, 15, 3], [92, 13, 8], [97, 17, 5],
];

export const Petals = () => (
  <div className="petals" aria-hidden="true">
    {petals.map(([left, duration, delay]) => (
      <span key={left} style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `-${delay}s` }} />
    ))}
  </div>
);
