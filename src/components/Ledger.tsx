/* "When the market falls, this doesn't." as one picture.
   The same $100,000 through the same two years: the market drops 35%,
   then rebounds 20%. The floor account posts 0% in the down year.
   General arithmetic for the concept, not a policy illustration. */
const MARKET = [100_000, 65_000, 78_000];
const FLOOR = [100_000, 100_000, 120_000];
const TICKS = ["Start", "Year 1: −35%", "Year 2: +20%"];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function FloorChart() {
  const W = 560;
  const H = 260;
  const pad = { l: 16, r: 104, t: 20, b: 40 };
  const min = 50_000;
  const max = 130_000;
  const x = (i: number) => pad.l + (i / 2) * (W - pad.l - pad.r);
  const y = (v: number) =>
    pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const path = (s: number[]) =>
    s.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v).toFixed(1)}`).join(" ");

  return (
    <figure className="chart" data-reveal="">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="The same $100,000 over two years. The market account falls to $65,000, then ends at $78,000. The floor account holds at $100,000, then ends at $120,000."
      >
        <line
          className="chart__base"
          x1={pad.l}
          x2={W - pad.r}
          y1={y(100_000)}
          y2={y(100_000)}
        />
        <path
          className="chart__line chart__line--market"
          pathLength={1}
          d={path(MARKET)}
        />
        <path
          className="chart__line chart__line--floor"
          pathLength={1}
          d={path(FLOOR)}
        />
        {MARKET.map((v, i) => (
          <circle
            key={`m${TICKS[i]}`}
            className="chart__dot chart__dot--market"
            style={{ "--p": i } as React.CSSProperties}
            cx={x(i)}
            cy={y(v)}
            r={4.5}
          />
        ))}
        {FLOOR.map((v, i) => (
          <circle
            key={`f${TICKS[i]}`}
            className="chart__dot chart__dot--floor"
            style={{ "--p": i } as React.CSSProperties}
            cx={x(i)}
            cy={y(v)}
            r={4.5}
          />
        ))}
        <text
          className="chart__end chart__end--floor"
          x={x(2) + 14}
          y={y(FLOOR[2]) + 6}
        >
          {usd.format(FLOOR[2])}
        </text>
        <text className="chart__end" x={x(2) + 14} y={y(MARKET[2]) + 6}>
          {usd.format(MARKET[2])}
        </text>
        {TICKS.map((t, i) => (
          <text
            key={t}
            className="chart__tick"
            x={x(i)}
            y={H - 10}
            textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
          >
            {t}
          </text>
        ))}
      </svg>
      <figcaption className="chart__legend">
        <span>
          <i className="chart__key chart__key--floor" aria-hidden="true" />
          Account with a floor
        </span>
        <span>
          <i className="chart__key chart__key--market" aria-hidden="true" />
          Market account
        </span>
      </figcaption>
    </figure>
  );
}
