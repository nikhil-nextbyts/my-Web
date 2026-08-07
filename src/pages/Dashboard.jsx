import { Clock, TrendingUp, Flame } from "lucide-react";
import React from 'react';
import { useWakaTime } from "../hooks/useWakaTime.js";
import GithubContributions from "../components/Githubcontributions.jsx";
import { motion } from "framer-motion";

const WAKATIME_API_KEY = import.meta.env.VITE_WAKATIME_API_KEY;

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const STAT_META = [
  {
    key: "total",
    title: "Total time coded",
    value: "200",
    unit: "hrs",
    sub: "since Jan 2026",
    icon: Clock,
    accent: "text-blue-400",
    ring: "border-blue-500/30 hover:border-blue-500/50 dark:border-blue-500/20 dark:hover:border-blue-500/40",
    shadow: "shadow-blue-400/20",
  },
  {
    key: "dailyAverage",
    title: "Daily average",
    value: "9",
    unit: "hrs",
    sub: "over the last month",
    icon: TrendingUp,
    accent: "text-amber-400",
    ring: "border-amber-500/30 hover:border-amber-500/50 dark:border-amber-500/20 dark:hover:border-amber-500/40",
    shadow: "shadow-amber-400/20",
  },
  {
    key: "bestDay",
    title: "Best day",
    value: "8",
    unit: "hrs",
    sub: "single-day record",
    icon: Flame,
    accent: "text-emerald-400",
    ring: "border-emerald-500/30 hover:border-emerald-500/50 dark:border-emerald-500/20 dark:hover:border-emerald-500/40",
    shadow: "shadow-emerald-400/20",
  },
];

function CardSkeleton() {
  return (
    <li className="flex h-full flex-col gap-3 rounded-xl border border-gray-500/10 bg-black/3 dark:bg-white/5 p-6 animate-pulse">
      <div className="h-5 w-5 rounded bg-gray-500/20" />
      <div className="flex flex-col gap-2">
        <div className="h-3 w-24 rounded bg-gray-500/20" />
        <div className="h-8 w-16 rounded bg-gray-500/20" />
      </div>
      <div className="h-3 w-20 rounded bg-gray-500/20" />
    </li>
  );
}


function Dashboard() {
  const { data, loading, error } = useWakaTime(
    "/api/v1/users/current/stats/all_time",
    WAKATIME_API_KEY,
  );

   const values = data && {
     total: data.human_readable_total,
     dailyAverage: data.human_readable_daily_average,
     bestDay: data.best_day?.text,
   };

   const isPending =
     data?.status === "pending_update" || data?.percent_calculated < 100;

  return (
    <motion.section
      className="bg-background text-text px-6 py-24 "
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div className="max-w-4xl mx-auto text-start ">
        <h1 className="text-3xl font-semibold font-mono">Coding Activity</h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl">
          Real-time coding statistics from WakaTime. Tracking my development
          journey across all projects and languages.
        </p>

        {error && (
          <p className="mt-10 text-sm text-red-500">
            Couldn't load coding stats right now.
          </p>
        )}

        {!error && !loading && isPending && (
          <p className="mt-10 text-sm text-gray-500 dark:text-gray-500">
            WakaTime is still calculating your stats — this can take a little
            while on a new account. Check back in a few hours.
          </p>
        )}

        <motion.ul
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {loading
            ? STAT_META.map((item) => <CardSkeleton key={item.key} />)
            : STAT_META.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    variants={Item}
                    key={item.key}
                    className={`flex h-full flex-col gap-3 items-center rounded-xl border bg-black/3 dark:bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.ring} ${item.shadow}`}
                  >
                    <Icon
                      size={20}
                      className={item.accent}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sm text-gray-600 dark:text-gray-400">
                        {item.title}
                      </h2>
                      <p className={`text-2xl font-extrabold ${item.accent}`}>
                        {values?.[item.key] ?? "—"}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
        </motion.ul>

        <p className="mt-6 flex items-center gap-2 text-xs text-gray-500">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live sync from WakaTime
        </p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl font-mono">Contribution Graph</h2>
          <div className="mt-6 rounded-xl bg-black/3 dark:bg-white/5 backdrop-blur-md hover:shadow-xl">
            <GithubContributions />
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export  {Dashboard};
