"use client";

import { useEffect, useState } from "react";

// Opening hours of the showroom, Paris time. Index 0 = Sunday. Keep in step with CONTACT.hours.
const HOURS: ([number, number] | null)[] = [null, [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [10, 16]];
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function parisNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, time: (Number(get("hour")) % 24) + Number(get("minute")) / 60 };
}

export function status() {
  const { day, time } = parisNow();
  const today = HOURS[day];
  if (today && time >= today[0] && time < today[1]) return { open: true, day, text: `Ouvert · jusqu'à ${today[1]} h` };
  if (today && time < today[0]) return { open: false, day, text: `Fermé · ouvre à ${today[0]} h` };
  for (let k = 1; k <= 7; k++) {
    const d = (day + k) % 7;
    const h = HOURS[d];
    if (h) return { open: false, day, text: `Fermé · ouvre ${k === 1 ? "demain" : DAYS[d]} à ${h[0]} h` };
  }
  return { open: false, day, text: "Fermé" };
}

/** Live "open / closed" line. Renders nothing until the browser clock is read. */
export default function OpenNow({ className = "" }: { className?: string }) {
  const [s, set] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => {
    set(status());
    const t = setInterval(() => set(status()), 60_000);
    return () => clearInterval(t);
  }, []);
  if (!s) return <p className={`h-6 ${className}`} />;
  return (
    <p className={`flex h-6 items-center gap-3 text-sm font-bold ${className}`}>
      <span className="relative flex h-2.5 w-2.5">
        {s.open && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />}
        <span className={`relative h-2.5 w-2.5 rounded-full ${s.open ? "bg-emerald-400" : "bg-white/40"}`} />
      </span>
      {s.text}
    </p>
  );
}

/** Opening-hours table with today's row highlighted. `rows` = CONTACT.hours. */
export function Hours({ rows }: { rows: readonly (readonly string[])[] }) {
  const [day, setDay] = useState(-1);
  useEffect(() => setDay(parisNow().day), []);
  // row 0 = Monday–Friday, row 1 = Saturday
  const on = day >= 1 && day <= 5 ? 0 : day === 6 ? 1 : -1;
  return (
    <dl>
      {rows.map(([d, h], n) => (
        <div key={d} className={`flex items-baseline justify-between border-t border-white/15 py-4 transition ${n === on ? "text-rp-clay" : ""}`}>
          <dt className="font-semibold">
            {d}
            {n === on && <span className="ml-3 text-xs font-bold uppercase tracking-widest">aujourd&apos;hui</span>}
          </dt>
          <dd className="text-xl font-extrabold tabular-nums">{h}</dd>
        </div>
      ))}
      <div className={`flex items-baseline justify-between border-y border-white/15 py-4 ${day === 0 ? "text-rp-clay" : "text-white/50"}`}>
        <dt className="font-semibold">Dimanche</dt>
        <dd className="text-xl font-extrabold">Fermé</dd>
      </div>
    </dl>
  );
}
