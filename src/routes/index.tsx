import { createFileRoute, Link, redirect } from '@tanstack/react-router';
import { useLiveQuery } from '@tanstack/react-db';
import { db } from '../lib/db';

export const Route = createFileRoute('/')({
  beforeLoad: ({ context }) => {
    if (!context.auth.session) {
      throw redirect({ to: '/login' });
    }
  },
  component: DashboardComponent,
});

function DashboardComponent() {
  const { data: animals = [] } = useLiveQuery((q) => 
    q.from({ a: db.animals }).select(({ a }) => a)
  );

  const activeAnimalsCount = animals.filter(a => !a.is_deleted && a.archived !== true).length;
  const isolationCount = animals.filter(a => a.is_quarantine === true).length;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">KOA Hub V3</h1>
          <p className="text-sm text-slate-400 mt-1">Clinical Husbandry & Logistics Overview</p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-[#0f1117] border border-slate-800 px-4 py-2.5 rounded-lg min-w-[120px]">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">Total Animals</span>
            <span className="text-xl font-bold text-white">{animals.length}</span>
          </div>
          <div className="bg-[#0f1117] border border-slate-800 px-4 py-2.5 rounded-lg min-w-[120px]">
            <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold block">In Quarantine</span>
            <span className="text-xl font-bold text-amber-400">{isolationCount}</span>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link to="/" className="group block p-5 bg-[#0f1117] border border-slate-800 hover:border-slate-700 rounded-xl transition-all">
          <h2 className="text-lg font-semibold text-white group-hover:text-sky-400 flex items-center gap-2">🦅 Animal Registry</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">Manage avian profiles, microchip parameters, temperature parameters, and red list status configurations.</p>
        </Link>
        <Link to="/" className="group block p-5 bg-[#0f1117] border border-slate-800 hover:border-slate-700 rounded-xl transition-all">
          <h2 className="text-lg font-semibold text-white group-hover:text-emerald-400 flex items-center gap-2">🩺 Clinical Logging</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">Record SOAP assessments, monitor weights, schedule veterinary operations, and process active isolation logs.</p>
        </Link>
        <Link to="/" className="group block p-5 bg-[#0f1117] border border-slate-800 hover:border-slate-700 rounded-xl transition-all">
          <h2 className="text-lg font-semibold text-white group-hover:text-indigo-400 flex items-center gap-2">📋 Shift Logs & Timesheets</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">Manage operational logs, track daily compliance rounds, execute timesheet markers, and review safety drills.</p>
        </Link>
      </section>
    </div>
  );
}