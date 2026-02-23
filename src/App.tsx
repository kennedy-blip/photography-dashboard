import { StatsCards } from './components/StatsCards';
import { LensUsageChart } from './components/LensUsageChart';
import { ApertureHistogram } from './components/ApertureHistogram';
import { LocationMap } from './components/LocationMap';
import { CameraBodyStats } from './components/CameraBodyStats';
import { BestShotsGallery } from './components/BestShotsGallery';

export function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-200">
                <svg
                  className="w-6 h-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="6" width="20" height="14" rx="2" />
                  <circle cx="12" cy="13" r="4" />
                  <path d="M7 6V4a1 1 0 011-1h8a1 1 0 011 1v2" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">PhotoDash</h1>
                <p className="text-xs text-slate-500">Photography Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span>Live Data</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Stats Overview */}
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Overview</h2>
            <StatsCards />
          </section>

          {/* Charts Row */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LensUsageChart />
            <ApertureHistogram />
          </section>

          {/* Map and Camera Stats Row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LocationMap />
            </div>
            <div>
              <CameraBodyStats />
            </div>
          </section>

          {/* Gallery */}
          <section>
            <BestShotsGallery />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2024 PhotoDash. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span>Built with React & Tailwind CSS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
