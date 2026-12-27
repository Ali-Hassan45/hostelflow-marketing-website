import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BedDouble,
  CreditCard,
  Building2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

type ShowcaseTab = 'overview' | 'students' | 'rooms' | 'fees';

const tabs: { id: ShowcaseTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Analytics Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Student Directory', icon: Users },
  { id: 'rooms', label: 'Rooms & Beds', icon: BedDouble },
  { id: 'fees', label: 'Fees & Payments', icon: CreditCard },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('overview');

  return (
    <section className="relative overflow-hidden bg-midnight py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-section-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid opacity-35" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-royal/30 bg-royal/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-electric">
            Product Preview
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
            One Unified Workspace for Every Hostel Department
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Switch seamlessly between occupancy, student records, fee collections, and branch
            operations. Below is an interactive sample preview of the HostelFlow workflow.
          </p>
        </Reveal>

        {/* Browser / Laptop Mockup */}
        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-deep shadow-dark-card">
            {/* Browser Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-midnight px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="rounded-lg border border-white/10 bg-navy-deep px-3 py-1 text-xs text-slate-400">
                app.hostelflow — Interactive Sample Preview
              </div>
              <span className="rounded-full border border-teal-accent/30 bg-teal-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-accent">
                Sample Data Only
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Sidebar Preview */}
              <aside className="border-b border-white/10 bg-midnight/60 p-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:p-5">
                <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-secondary/70 px-3 py-2.5">
                  <Building2 className="h-4 w-4 text-teal-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">Main Campus Hostel</p>
                    <p className="truncate text-[11px] text-slate-400">Branch View • Sample</p>
                  </div>
                </div>

                <div className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all sm:text-sm ${
                          active
                            ? 'bg-royal text-white shadow-sm shadow-royal/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Main Content Area */}
              <div className="p-5 sm:p-7 lg:col-span-9">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="rounded-xl border border-white/10 bg-navy-secondary/70 p-4">
                        <p className="text-xs text-slate-400">Active Students (Sample)</p>
                        <p className="mt-1.5 font-display text-2xl font-bold text-white">248</p>
                        <p className="mt-1 text-xs text-teal-accent">91% bed capacity utilized</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-navy-secondary/70 p-4">
                        <p className="text-xs text-slate-400">Monthly Fee Status (Sample)</p>
                        <p className="mt-1.5 font-display text-2xl font-bold text-white">94.2%</p>
                        <p className="mt-1 text-xs text-slate-300">234 of 248 invoices settled</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-navy-secondary/70 p-4">
                        <p className="text-xs text-slate-400">Open Complaints (Sample)</p>
                        <p className="mt-1.5 font-display text-2xl font-bold text-white">4</p>
                        <p className="mt-1 text-xs text-amber-300">Assigned to maintenance</p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-navy-secondary/50 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-sm font-semibold text-white">
                          Floor-by-Floor Occupancy Summary (Sample)
                        </h3>
                        <span className="text-xs text-slate-400">Updated live in SaaS</span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {[
                          { floor: 'Ground Floor — Block A', occupied: '38 / 40 beds', pct: '95%' },
                          { floor: 'First Floor — Block A', occupied: '54 / 60 beds', pct: '90%' },
                          { floor: 'Second Floor — Block B', occupied: '48 / 56 beds', pct: '86%' },
                        ].map((row) => (
                          <div key={row.floor}>
                            <div className="flex justify-between text-xs text-slate-300">
                              <span>{row.floor}</span>
                              <span>{row.occupied}</span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-royal to-teal-accent"
                                style={{ width: row.pct }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'students' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        Student Directory (Sample Preview)
                      </h3>
                      <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        Filter by Branch / Room / Status
                      </span>
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-white/10">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-midnight/80 text-slate-400">
                          <tr>
                            <th className="px-4 py-3 font-medium">Resident</th>
                            <th className="px-4 py-3 font-medium">Room & Bed</th>
                            <th className="px-4 py-3 font-medium">Guardian</th>
                            <th className="px-4 py-3 font-medium">Fee Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-slate-200">
                          {[
                            { name: 'Hamza Tariq', room: 'Room 104 • Bed B', guardian: 'Tariq Mahmood', status: 'Paid' },
                            { name: 'Usman Ali', room: 'Room 208 • Bed A', guardian: 'Muhammad Ali', status: 'Paid' },
                            { name: 'Bilal Ahmed', room: 'Room 302 • Bed C', guardian: 'Ahmed Raza', status: 'Pending' },
                          ].map((s) => (
                            <tr key={s.name} className="bg-navy-secondary/40">
                              <td className="px-4 py-3 font-medium text-white">{s.name}</td>
                              <td className="px-4 py-3 text-slate-300">{s.room}</td>
                              <td className="px-4 py-3 text-slate-300">{s.guardian}</td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                    s.status === 'Paid'
                                      ? 'bg-emerald-500/15 text-emerald-300'
                                      : 'bg-amber-500/15 text-amber-300'
                                  }`}
                                >
                                  {s.status === 'Paid' ? (
                                    <CheckCircle2 className="h-3 w-3" />
                                  ) : (
                                    <AlertCircle className="h-3 w-3" />
                                  )}
                                  {s.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'rooms' && (
                  <div className="space-y-4">
                    <h3 className="font-display text-base font-semibold text-white">
                      Room & Bed Allocation Matrix (Sample Preview)
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        { room: 'Room 101 (4-Bed)', beds: ['Occupied', 'Occupied', 'Occupied', 'Available'] },
                        { room: 'Room 102 (3-Bed)', beds: ['Occupied', 'Occupied', 'Occupied'] },
                        { room: 'Room 103 (4-Bed)', beds: ['Occupied', 'Available', 'Occupied', 'Available'] },
                      ].map((r) => (
                        <div key={r.room} className="rounded-xl border border-white/10 bg-navy-secondary/60 p-4">
                          <p className="text-sm font-semibold text-white">{r.room}</p>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {r.beds.map((status, idx) => (
                              <div
                                key={`${r.room}-${idx}`}
                                className={`rounded-lg border px-2.5 py-1.5 text-center text-xs font-medium ${
                                  status === 'Occupied'
                                    ? 'border-royal/30 bg-royal/15 text-blue-200'
                                    : 'border-teal-accent/35 bg-teal-accent/15 text-teal-accent'
                                }`}
                              >
                                Bed {idx + 1}: {status}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'fees' && (
                  <div className="space-y-4">
                    <h3 className="font-display text-base font-semibold text-white">
                      Fee Collection & Payment Ledger (Sample Preview)
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-navy-secondary/60 p-4">
                        <p className="text-xs text-slate-400">Invoices Settled This Cycle</p>
                        <p className="mt-1 font-display text-2xl font-bold text-emerald-300">234</p>
                        <p className="mt-1 text-xs text-slate-300">All receipts logged with payment date</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-navy-secondary/60 p-4">
                        <p className="text-xs text-slate-400">Pending Invoices</p>
                        <p className="mt-1 font-display text-2xl font-bold text-amber-300">14</p>
                        <p className="mt-1 text-xs text-slate-300">Ready for follow-up by branch staff</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
