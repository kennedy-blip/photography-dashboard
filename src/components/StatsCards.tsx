import { totalPhotos, totalShoots, countriesVisited, yearsActive } from '../data/sampleData';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  gradient: string;
}

function StatCard({ icon, label, value, gradient }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          {icon}
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900">{typeof value === 'number' ? value.toLocaleString() : value}</p>
          <p className="text-sm text-slate-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        icon={
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="2" y="6" width="20" height="14" rx="2" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        }
        label="Total Photos"
        value={totalPhotos}
        gradient="from-violet-500 to-purple-600"
      />
      <StatCard
        icon={
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        }
        label="Photo Shoots"
        value={totalShoots}
        gradient="from-pink-500 to-rose-600"
      />
      <StatCard
        icon={
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 000 20M2 12h20" />
          </svg>
        }
        label="Countries Visited"
        value={countriesVisited}
        gradient="from-blue-500 to-cyan-600"
      />
      <StatCard
        icon={
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M12 2v20M2 12h20" />
            <circle cx="12" cy="12" r="10" />
          </svg>
        }
        label="Years Active"
        value={yearsActive}
        gradient="from-emerald-500 to-teal-600"
      />
    </div>
  );
}
