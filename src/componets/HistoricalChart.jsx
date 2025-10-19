import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function HistoricalChart({ data, title, unit }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            angle={-45}
            textAnchor="end"
            height={60}
            tick={{ fontSize: 12, fill: '#374151' }}/>
          <YAxis
            label={{ value: unit, angle: -90, position: 'insideLeft', fill: '#374151' }}
            tick={{ fontSize: 12, fill: '#374151' }}/>
          <Tooltip formatter={(v) => [v.toFixed(2), title]} labelFormatter={(d) => `Data: ${d}`} />
          <Legend />
          <Line type="monotone" dataKey="value" stroke="#2563eb" dot={false} name={`${title} (${unit})`} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
