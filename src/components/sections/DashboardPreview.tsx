import { Users, DoorOpen, BedDouble, Wallet, TrendingUp, Clock } from 'lucide-react';

const sampleStats = [
  {
    label: 'Total Students',
    value: '248',
    meta: 'Active residents',
    icon: Users,
    accent: 'text-electric bg-royal/15 border-royal/25',
  },
  {
    label: 'Room Occupancy',
    value: '91%',
    meta: '68 of 74 rooms',
    icon: DoorOpen,
    accent: 'text-teal-accent bg-teal-accent/15 border-teal-accent/25',
  },
  {
    label: 'Available Beds',
    value: '24',
    meta: 'Across 3 floors',
    icon: BedDouble,
    accent: 'text-sky-300 bg-sky-400/15 border-sky-400/25',
  },
  {
    label: 'Fee Collection',
    value: '94.2%',
    meta: 'Monthly cycle',
    icon: Wallet,
    accent: 'text-emerald-300 bg-emerald-400/15 border-emerald-400/25',
  },
];

const sampleBars = [
  { month: 'Jul', height: '58%' },
  { month: 'Aug', height: '72%' },
  { month: 'Sep', height: '84%' },
  { month: 'Oct', height: '78%' },
  { month: 'Nov', height: '91%' },
  { month: 'Dec', height: '94%' },
];

const sampleActivity = [
  { title: 'Bed B-14 allocated', detail: 'Student #HF-1042 • Block A', time: '12m ago', dot: 'bg-teal-accent' },
  { title: 'Monthly fee recorded', detail: 'Room 204 • Invoice #INV-884', time: '45m ago', dot: 'bg-electric' },
  { title: 'Maintenance resolved', detail: 'Floor 2 Plumbing • Warden desk', time: '2h ago', dot: 'bg-emerald-400' },
];

export function DashboardPreview() {
  return (
    <div className="relative">
      {/* Ambient glow behind dashboard */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-royal/25 via-electric/10 to-teal-accent/20 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-deep/95 shadow-dark-card backdrop-blur-md">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-midnight/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-medium text-slate-400">
              HostelFlow Workspace
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-accent/30 bg-teal-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-accent">
            Sample Preview
          </span>
        </div>

        {/* Dashboard Body */}
        <div className="p-4 sm:p-5">
          {/* KPI Grid */}
          <div className="grid grid-cols-2 gap-3">
            {sampleStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-navy-secondary/70 p-3.5 transition-colors hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">{stat.label}</span>
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${stat.accent}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{stat.meta}</div>
                </div>
              );
            })}
          </div>

          {/* Analytics + Recent Activity */}
          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Business Analytics */}
            <div className="rounded-xl border border-white/10 bg-navy-secondary/60 p-3.5 sm:col-span-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-teal-accent" aria-hidden="true" />
                  <span className="text-xs font-semibold text-white">Collection Trend</span>
                </div>
                <span className="text-[11px] text-slate-400">Sample data</span>
              </div>
              <div className="mt-4 flex h-24 items-end justify-between gap-2 px-1">
                {sampleBars.map((bar) => (
                  <div key={bar.month} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-18 w-full items-end rounded-md bg-white/5 p-0.5" style={{ height: '72px' }}>
                      <div
                        className="w-full rounded-sm bg-gradient-to-t from-royal to-teal-accent transition-all"
                        style={{ height: bar.height }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{bar.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-xl border border-white/10 bg-navy-secondary/60 p-3.5 sm:col-span-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Recent Activity</span>
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </div>
              <div className="mt-3 space-y-2.5">
                {sampleActivity.map((item) => (
                  <div key={item.title} className="flex items-start gap-2">
                    <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-slate-200">{item.title}</p>
                      <p className="truncate text-[10px] text-slate-400">
                        {item.detail} • {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
