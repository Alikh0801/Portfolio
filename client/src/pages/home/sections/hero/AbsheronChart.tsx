import { memo, type CSSProperties } from "react";
import chart from "./absheron.json";

/**
 * Absheron peninsula and the Caspian around it, 48.3–50.7°E, 39.8–40.9°N.
 * The coast comes from OpenStreetMap; the lines are true offsets from it, the
 * way engraved sea charts shade water ("waterlining").
 */
export const AbsheronChart = memo(function AbsheronChart() {
  const { width, height, land, waterlines, places } = chart;
  const [bakuX, bakuY] = places.baku;

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="var(--shore)">
        {waterlines.map((d, i) => (
          <path
            key={i}
            className="chart__water"
            d={d}
            style={
              {
                "--i": i,
                "--strength": (0.62 * (1 - i / waterlines.length)).toFixed(2),
              } as CSSProperties
            }
          />
        ))}
      </g>
      <path className="chart__land" d={land} fillRule="evenodd" />

      <text
        className="chart__label chart__label--sea"
        x={places.sea[0]}
        y={places.sea[1]}
        lang="az"
      >
        Xəzər dənizi
      </text>
      <circle className="chart__ping" cx={bakuX} cy={bakuY - 6} r="7" />
      <circle className="chart__baku" cx={bakuX} cy={bakuY - 6} r="7" />
      <text
        className="chart__label"
        x={bakuX - 18}
        y={bakuY - 12}
        textAnchor="end"
        lang="az"
      >
        Bakı
      </text>
    </svg>
  );
});
