import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { apertureData } from '../data/sampleData';

export function ApertureHistogram() {
  const maxCount = Math.max(...apertureData.map((d) => d.count));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Aperture Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={apertureData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="aperture"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
              }}
              cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
              formatter={(value: number | undefined) => [`${value || 0} photos`, 'Count']}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {apertureData.map((entry, index) => {
                const intensity = entry.count / maxCount;
                const r = Math.round(139 * intensity + 50);
                const g = Math.round(92 * intensity + 50);
                const b = Math.round(246 * intensity + 50);
                return <Cell key={`cell-${index}`} fill={`rgb(${r}, ${g}, ${b})`} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>Most used: <strong className="text-slate-900">f/8.0</strong></span>
        <span>Total shots: <strong className="text-slate-900">{apertureData.reduce((sum, d) => sum + d.count, 0)}</strong></span>
      </div>
    </div>
  );
}
