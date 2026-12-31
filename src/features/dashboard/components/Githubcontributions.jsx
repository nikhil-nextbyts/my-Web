import { useMemo, useState } from "react";
import { useGithubContributions } from "../hooks/useGithubContributions.js";

const GITHUB_USERNAME = "nikhil-nextbyts";

const SQUARE = 13; // px
const GAP = 3; // px
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = [
  { value: "last", label: "Last 12 months" },
  { value: "all", label: "All time" },
  ...[0, 1, 2].map((i) => ({
    value: String(CURRENT_YEAR - i),
    label: String(CURRENT_YEAR - i),
  })),
];

// Level 0-4 comes pre-bucketed from the API, matching GitHub's own scale.
const LEVEL_CLASSES = [
  "bg-gray-500/10",
  "bg-emerald-200 dark:bg-emerald-900",
  "bg-emerald-300 dark:bg-emerald-700",
  "bg-emerald-500 dark:bg-emerald-500",
  "bg-emerald-700 dark:bg-emerald-300",
];

function buildWeeks(contributions) {
  const startPad = new Date(`${contributions[0].date}T00:00:00`).getDay();
  const padded = [...Array(startPad).fill(null), ...contributions];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  const last = weeks[weeks.length - 1];
  while (last.length < 7) last.push(null);

  return weeks;
}

// showYear=true adds a short year suffix on January labels — needed once
// the graph spans more than one year ("All time"), otherwise two separate
// Januarys are indistinguishable.
function buildMonthLabels(weeks, showYear) {
  const labels = {};
  let lastMonth = -1;
  weeks.forEach((week, i) => {
    const firstDay = week.find((d) => d);
    if (!firstDay) return;
    const date = new Date(`${firstDay.date}T00:00:00`);
    const month = date.getMonth();
    if (month !== lastMonth) {
      labels[i] =
        showYear && month === 0
          ? `${MONTH_NAMES[month]} '${String(date.getFullYear()).slice(2)}`
          : MONTH_NAMES[month];
      lastMonth = month;
    }
  });
  return labels;
}

function formatTooltip(day) {
  if (!day) return "";
  const date = new Date(`${day.date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const count =
    day.count === 1 ? "1 contribution" : `${day.count} contributions`;
  return `${count} on ${date}`;
}

function GraphSkeleton() {
  return (
    <div className="animate-pulse flex gap-1">
      {Array.from({ length: 52 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1">
          {Array.from({ length: 7 }).map((_, j) => (
            <div
              key={j}
              style={{ width: SQUARE, height: SQUARE }}
              className="rounded-xs bg-gray-500/10"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function GithubContributions() {
  const [year, setYear] = useState("last");
  const { data, loading, error } = useGithubContributions(
    GITHUB_USERNAME,
    year,
  );

  const { weeks, monthLabels, total } = useMemo(() => {
    if (!data?.contributions?.length) {
      return { weeks: [], monthLabels: {}, total: 0 };
    }
    const w = buildWeeks(data.contributions);
    return {
      weeks: w,
      monthLabels: buildMonthLabels(w, year === "all"),
      total: Object.values(data.total ?? {}).reduce((a, b) => a + b, 0),
    };
  }, [data, year]);

  return (
    <div className="rounded-xl border border-gray-500/10 bg-black/90 dark:bg-black/2 px-5 py-8 shadow-green-500 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-sm text-gray-600 dark:text-gray-400">
            GitHub contributions
          </h2>
          {!loading && !error && (
            <span className="text-xs text-gray-500">
              {total.toLocaleString()} contributions
            </span>
          )}
        </div>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="text-xs bg-transparent border border-gray-500/20 rounded-md px-2 py-1 text-gray-600 dark:text-gray-400"
        >
          {YEAR_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="text-sm text-red-500">Couldn't load contribution data.</p>
      )}

      {loading && <GraphSkeleton />}

      {!loading && !error && weeks.length > 0 && (
        <div className="overflow-x-auto">
          <div style={{ minWidth: weeks.length * (SQUARE + GAP) }}>
            <div className="flex mb-1" style={{ gap: GAP }}>
              {weeks.map((_, i) => (
                <div
                  key={i}
                  style={{ width: SQUARE, fontSize: 10 }}
                  className="text-gray-500 shrink-0 whitespace-nowrap"
                >
                  {monthLabels[i] ?? ""}
                </div>
              ))}
            </div>
            <div className="flex" style={{ gap: GAP }}>
              {weeks.map((week, i) => (
                <div key={i} className="flex flex-col" style={{ gap: GAP }}>
                  {week.map((day, j) => (
                    <div
                      key={j}
                      title={day ? formatTooltip(day) : undefined}
                      style={{ width: SQUARE, height: SQUARE }}
                      className={`rounded-xs ${
                        day ? LEVEL_CLASSES[day.level] : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-gray-500">
        <span>Less</span>
        {LEVEL_CLASSES.map((cls, i) => (
          <div
            key={i}
            style={{ width: SQUARE, height: SQUARE }}
            className={`rounded-xs ${cls}`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default GithubContributions;
