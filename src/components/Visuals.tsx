/* Small product-style vignettes that show each idea instead of explaining it.
   Concepts only: no policy illustration figures. */

export type IconName =
  | "house"
  | "heart"
  | "landmark"
  | "scale"
  | "briefcase"
  | "percent"
  | "umbrella"
  | "wallet"
  | "check"
  | "x"
  | "shield"
  | "shieldCheck"
  | "dollar"
  | "pin"
  | "video"
  | "trendUp"
  | "lockOpen"
  | "clock"
  | "phone";

/* Lucide line icons (ISC) */
const PATHS: Record<IconName, React.ReactNode> = {
  house: (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  heart: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  landmark: (
    <>
      <path d="M3 22h18" />
      <path d="M6 18v-7" />
      <path d="M10 18v-7" />
      <path d="M14 18v-7" />
      <path d="M18 18v-7" />
      <path d="M12 2 20 7H4z" />
    </>
  ),
  scale: (
    <>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </>
  ),
  briefcase: (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  percent: (
    <>
      <path d="M19 5 5 19" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </>
  ),
  umbrella: (
    <>
      <path d="M22 12a10.06 10.06 1 0 0-20 0Z" />
      <path d="M12 12v8a2 2 0 0 0 4 0" />
      <path d="M12 2v1" />
    </>
  ),
  wallet: (
    <>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  shield: (
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  ),
  shieldCheck: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  dollar: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
      <path d="M12 18V6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  video: (
    <>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </>
  ),
  trendUp: (
    <>
      <path d="M16 7h6v6" />
      <path d="m22 7-8.5 8.5-5-5L2 17" />
    </>
  ),
  lockOpen: (
    <>
      <rect width="18" height="11" x="3" y="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  phone: (
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  ),
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`icon ${className ?? ""}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

/* A rising cash-value curve */
function Curve({ className, id }: { className?: string; id: string }) {
  return (
    <svg
      className={`curve ${className ?? ""}`}
      viewBox="-2 -6 248 90"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1338be" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1338be" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="curve__fill"
        d="M0 72 C40 68 70 62 100 52 S160 30 190 20 S225 8 240 4 V80 H0 Z"
        fill={`url(#${id})`}
      />
      <path
        className="curve__line"
        pathLength={1}
        d="M0 72 C40 68 70 62 100 52 S160 30 190 20 S225 8 240 4"
        fill="none"
        stroke="#1338be"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle className="curve__dot" cx="240" cy="4" r="4" fill="#1338be" />
    </svg>
  );
}

/* ── Benefit vignettes ──────────────────────────────────────── */
export function GrowthVisual() {
  return (
    <div className="vig" aria-hidden="true">
      <p className="vig__label">Cash value</p>
      <Curve className="vig__curve" id="curve-growth" />
      <div className="vig__chips">
        <span className="chip">No contribution cap</span>
        <span className="chip">No income cutoff</span>
      </div>
    </div>
  );
}

export function AccessVisual() {
  return (
    <div className="vig" aria-hidden="true">
      <div className="vig__item">
        <span className="vig__dot">
          <Icon name="trendUp" />
        </span>
        <div>
          <b>Cash value</b>
          <span>Keeps compounding</span>
        </div>
        <span className="chip">Full balance</span>
      </div>
      <div className="vig__item">
        <span className="vig__dot">
          <Icon name="lockOpen" />
        </span>
        <div>
          <b>Policy loan</b>
          <span>No repayment schedule</span>
        </div>
        <span className="chip">Anytime</span>
      </div>
    </div>
  );
}

/* Index years against the account: down years post zero */
const YEARS = [12, -18, 9, 15, -8, 11];
export function ProtectionVisual() {
  const base = 56;
  const k = 2;
  return (
    <div className="vig" aria-hidden="true">
      <svg className="vig__bars" viewBox="0 0 240 96" aria-hidden="true">
        <line x1="0" x2="240" y1={base} y2={base} className="vig__zero" />
        {YEARS.map((r, i) => {
          const x = 10 + i * 38;
          const idx =
            r >= 0 ? { y: base - r * k, h: r * k } : { y: base, h: -r * k };
          const own = Math.max(r, 0);
          return (
            <g key={`${i}-${r}`} style={{ "--b": i } as React.CSSProperties}>
              <rect
                x={x}
                y={idx.y}
                width="12"
                height={idx.h}
                rx="2"
                className={`vig__bar ${r < 0 ? "vig__bar--down" : "vig__bar--index"}`}
              />
              {own > 0 ? (
                <rect
                  x={x + 14}
                  y={base - own * k}
                  width="12"
                  height={own * k}
                  rx="2"
                  className="vig__bar vig__bar--ours"
                />
              ) : (
                <rect
                  x={x + 14}
                  y={base - 2}
                  width="12"
                  height="3"
                  rx="1.5"
                  className="vig__bar vig__bar--ours"
                />
              )}
            </g>
          );
        })}
      </svg>
      <div className="vig__legend">
        <span>
          <i className="key key--index" />
          Index
        </span>
        <span>
          <i className="key key--ours" />
          Your account
        </span>
      </div>
    </div>
  );
}
