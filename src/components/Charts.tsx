import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ChartData } from '../types';

interface ChartsProps {
  chartData: ChartData;
}

const Charts = ({ chartData }: ChartsProps) => (
  <section>
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold text-white">Charts</h2>
      <span className="text-xs text-gray-500">Signal trends and distribution</span>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="grid grid-cols-1 gap-3 xl:grid-cols-3"
    >
      <ChartCard title="Volume over time" className="xl:col-span-2">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData.logsOverTime} margin={{ top: 8, right: 16, bottom: 0, left: -18 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#233044" />
            <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e2e8f0' }} />
            <Line type="monotone" dataKey="count" stroke="#60A5FA" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Severity mix">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData.severityDistribution}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.severityDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e2e8f0' }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      {chartData.errorTypes.length > 0 && (
        <ChartCard title="Top error types" className="xl:col-span-3">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData.errorTypes} margin={{ top: 8, right: 16, bottom: 0, left: -18 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#233044" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="count" fill="#94A3B8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </motion.div>
  </section>
);

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '8px',
  color: '#e2e8f0',
};

const ChartCard = ({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) => (
  <div className={`rounded-xl border border-border bg-card p-4 ${className}`}>
    <h3 className="mb-3 text-sm font-medium text-gray-200">{title}</h3>
    {children}
  </div>
);

export default Charts;
