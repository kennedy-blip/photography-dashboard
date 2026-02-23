import { cameraBodies } from '../data/sampleData';

export function CameraBodyStats() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Camera Bodies</h3>
      <div className="space-y-4">
        {cameraBodies.map((camera, index) => (
          <div
            key={camera.name}
            className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <circle cx="12" cy="13" r="4" />
                    <path d="M7 6V4a1 1 0 011-1h8a1 1 0 011 1v2" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{camera.name}</h4>
                  <p className="text-xs text-slate-500">{camera.sensorType}</p>
                </div>
              </div>
              <span className="text-xs font-medium px-2 py-1 bg-violet-100 text-violet-700 rounded-full">
                #{index + 1}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Shutter Count</p>
                <p className="text-lg font-bold text-slate-900">
                  {camera.shutterCount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Photos Taken</p>
                <p className="text-lg font-bold text-slate-900">
                  {camera.photosTaken.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Since</p>
                <p className="text-lg font-bold text-slate-900">
                  {new Date(camera.purchaseDate).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
