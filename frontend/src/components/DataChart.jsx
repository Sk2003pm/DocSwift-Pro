import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#60A5FA', '#34D399', '#FBBF24', '#F87171', '#A78BFA', '#F472B6'];

export default function DataChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-slate-500 italic text-center py-8">No chart data extracted.</div>;
  }

  // Determine chart type based on data length or just default to Bar Chart
  const isSmallData = data.length <= 4;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {isSmallData ? (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#020617', borderColor: '#1E293B', borderRadius: '0.5rem' }}
              itemStyle={{ color: '#F8FAFC' }}
            />
          </PieChart>
        ) : (
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis dataKey="name" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              cursor={{ fill: '#0F172A' }}
              contentStyle={{ backgroundColor: '#020617', borderColor: '#1E293B', borderRadius: '0.5rem' }}
              itemStyle={{ color: '#F8FAFC' }}
            />
            <Bar dataKey="value" fill="#60A5FA" radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}