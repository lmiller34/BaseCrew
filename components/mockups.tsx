"use client";

import { motion } from "framer-motion";
import { TrailBadge } from "@/components/ui/trail-badge";

export function Bar({ w, tone = "border" }: { w: string; tone?: "border" | "flare" | "green" }) {
  const bg = tone === "flare" ? "bg-flare" : tone === "green" ? "bg-piste-green" : "bg-border";
  return <div className={`h-2 rounded-full ${bg}`} style={{ width: w }} />;
}

/**
 * Soft radial glow sitting behind a mockup frame — the one "glass/gradient"
 * flourish reused across mockups, kept subtle and behind the content so it
 * never competes with legibility.
 */
function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(255,107,53,0.14),transparent)] blur-2xl"
    />
  );
}

/** Desktop dashboard mockup — inventory + checkout, built entirely from CSS, no image assets. */
export function DashboardMockup() {
  const rows = [
    { name: "Rossignol Experience 86", size: "172cm", status: "Available", tone: "green" as const },
    { name: "Salomon QST 92", size: "179cm", status: "Rented", tone: "flare" as const },
    { name: "Burton Custom X", size: "158cm", status: "Available", tone: "green" as const },
    { name: "K2 Mindbender 90Ti", size: "165cm", status: "Cleaning", tone: "border" as const },
  ];

  return (
    <div className="relative">
      <Glow />
      <div className="w-full overflow-hidden rounded-2xl border border-border/80 bg-surface/80 shadow-2xl shadow-black/50 backdrop-blur-xl">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 border-b border-border bg-gradient-to-b from-surface-raised to-surface-raised/70 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-piste-green/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-flare/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-piste-blue/70" />
          <span className="ml-3 font-mono text-[11px] text-mist">app.getbasecrew.com/inventory</span>
        </div>

        <div className="grid grid-cols-[140px_1fr] gap-0">
          {/* sidebar */}
          <div className="hidden flex-col gap-3 border-r border-border p-4 sm:flex">
            {["Dashboard", "Inventory", "Checkout", "Customers", "Reports"].map((item, i) => (
              <div
                key={item}
                className={`rounded-md px-2 py-1.5 text-xs transition-colors ${
                  i === 1 ? "bg-flare/15 text-flare" : "text-mist"
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          {/* main panel */}
          <div className="relative p-5">
            {/* Subtle animated cursor — simulates a live interaction without
                being distracting; purely decorative, GPU-cheap (transform only). */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 hidden h-3 w-3 rounded-full border-2 border-flare sm:block"
              animate={{
                top: ["18px", "78px", "78px", "18px"],
                left: ["230px", "230px", "40px", "40px"],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", times: [0, 0.35, 0.75, 1] }}
            />
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="font-display text-sm font-semibold text-snow">Inventory — Alpine Skis</div>
                <div className="font-mono text-[11px] text-mist">312 units · 289 available today</div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-piste-green/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-piste-green">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-piste-green" />
                Synced live
              </div>
            </div>

            <div className="space-y-2">
              {rows.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center justify-between rounded-lg border border-border/70 bg-night/40 px-3 py-2.5"
                >
                  <div>
                    <div className="text-xs font-medium text-snow">{r.name}</div>
                    <div className="font-mono text-[10px] text-mist">{r.size}</div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                      r.tone === "green"
                        ? "bg-piste-green/15 text-piste-green"
                        : r.tone === "flare"
                        ? "bg-flare/15 text-flare"
                        : "bg-border/60 text-mist"
                    }`}
                  >
                    {r.status}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-border/70 bg-night/40 p-3">
                <div className="font-mono text-[10px] uppercase text-mist">Checkouts today</div>
                <div className="mt-1 font-display text-xl font-bold text-snow">184</div>
                <Bar w="70%" tone="flare" />
              </div>
              <div className="rounded-lg border border-border/70 bg-night/40 p-3">
                <div className="font-mono text-[10px] uppercase text-mist">Avg. checkout</div>
                <div className="mt-1 font-display text-xl font-bold text-snow">2m 40s</div>
                <Bar w="45%" />
              </div>
              <div className="rounded-lg border border-border/70 bg-night/40 p-3">
                <div className="font-mono text-[10px] uppercase text-mist">Returns queued</div>
                <div className="mt-1 font-display text-xl font-bold text-snow">12</div>
                <Bar w="30%" tone="green" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phone mockup — quick checkout flow. */
export function PhoneMockup() {
  return (
    <div className="relative w-[220px] rounded-[2rem] border border-border/80 bg-surface/80 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
      <div className="rounded-[1.6rem] border border-border/60 bg-night p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-mist">Checkout</span>
          <TrailBadge rating="easy" className="text-[9px]" />
        </div>
        <div className="mb-3 rounded-xl bg-surface-raised p-3">
          <div className="text-xs font-medium text-snow">Danielle R.</div>
          <div className="font-mono text-[10px] text-mist">Boot 9 · Ski 172cm · Poles</div>
        </div>
        <div className="space-y-1.5">
          <Bar w="90%" />
          <Bar w="65%" />
          <Bar w="75%" />
        </div>
        <div className="mt-4 rounded-lg bg-flare py-2 text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-night">
          Confirm rental
        </div>
      </div>
    </div>
  );
}

/** Small tablet mockup — used in the product screens grid. */
export function TabletMockup({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-xl border border-border/80 bg-surface/70 p-4 shadow-lg shadow-black/30 backdrop-blur-md transition-colors duration-200 hover:border-mist/30">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-mist">{title}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-piste-green" />
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r} className="flex items-center justify-between rounded-md bg-night/50 px-2.5 py-2 text-[11px] text-mist">
            <span>{r}</span>
            <Bar w="30%" />
          </div>
        ))}
      </div>
    </div>
  );
}
