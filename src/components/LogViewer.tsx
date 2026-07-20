import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LogEntry, LogLevel } from '../types';

interface LogViewerProps {
  logs: LogEntry[];
  onLogSelect: (log: LogEntry) => void;
  selectedLog: LogEntry | null;
}

const LogViewer = ({ logs, onLogSelect, selectedLog }: LogViewerProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<LogLevel | 'all'>('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  const uniqueServices = useMemo(() => Array.from(new Set(logs.map((log) => log.service))), [logs]);
  const filteredLogs = useMemo(
    () =>
      logs.filter((log) => {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          log.message.toLowerCase().includes(query) ||
          log.service.toLowerCase().includes(query) ||
          log.level.toLowerCase().includes(query);
        const matchesSeverity = severityFilter === 'all' || log.level === severityFilter;
        const matchesService = serviceFilter === 'all' || log.service === serviceFilter;
        return matchesSearch && matchesSeverity && matchesService;
      }),
    [logs, searchQuery, serviceFilter, severityFilter],
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="border-b border-border px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Log Explorer</h2>
            <p className="mt-1 text-xs text-gray-500">{filteredLogs.length.toLocaleString()} matching entries</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search logs"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-9 w-72 rounded-lg border border-border bg-slate-900 pl-9 pr-3 font-mono text-xs text-white placeholder:text-gray-500 focus:border-accent focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-slate-900 px-2">
              <Filter className="h-3.5 w-3.5 text-gray-500" />
              <select
                value={severityFilter}
                onChange={(event) => setSeverityFilter(event.target.value as LogLevel | 'all')}
                className="h-9 bg-transparent text-xs text-gray-300 focus:outline-none"
              >
                <option value="all">All levels</option>
                <option value="INFO">INFO</option>
                <option value="DEBUG">DEBUG</option>
                <option value="WARN">WARN</option>
                <option value="ERROR">ERROR</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </div>
            <select
              value={serviceFilter}
              onChange={(event) => setServiceFilter(event.target.value)}
              className="h-9 rounded-lg border border-border bg-slate-900 px-3 text-xs text-gray-300 focus:border-accent focus:outline-none"
            >
              <option value="all">All services</option>
              {uniqueServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-h-[560px] overflow-auto bg-slate-950">
        <table className="w-full min-w-[920px] border-separate border-spacing-0 font-mono text-xs">
          <thead className="sticky top-0 z-10 bg-slate-900 text-gray-500">
            <tr>
              <th className="w-14 border-b border-border px-3 py-2 text-right font-medium">#</th>
              <th className="w-32 border-b border-border px-3 py-2 text-left font-medium">Time</th>
              <th className="w-28 border-b border-border px-3 py-2 text-left font-medium">Level</th>
              <th className="w-40 border-b border-border px-3 py-2 text-left font-medium">Service</th>
              <th className="border-b border-border px-3 py-2 text-left font-medium">Message</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log, index) => (
              <tr
                key={log.id}
                onClick={() => onLogSelect(log)}
                className={`cursor-pointer transition ${
                  selectedLog?.id === log.id
                    ? 'bg-blue-500/10 text-white'
                    : 'text-gray-300 hover:bg-slate-900'
                }`}
              >
                <td className="border-b border-slate-900 px-3 py-2 text-right text-gray-600">{index + 1}</td>
                <td className="border-b border-slate-900 px-3 py-2 text-gray-500">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </td>
                <td className="border-b border-slate-900 px-3 py-2">
                  <span className={`rounded px-1.5 py-0.5 font-semibold ${getLevelClass(log.level)}`}>{log.level}</span>
                </td>
                <td className="border-b border-slate-900 px-3 py-2 text-gray-400">{log.service}</td>
                <td className="border-b border-slate-900 px-3 py-2">{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
};

const getLevelClass = (level: LogLevel) => {
  switch (level) {
    case 'CRITICAL':
      return 'bg-purple-500/15 text-purple-300';
    case 'ERROR':
      return 'bg-red-500/15 text-red-300';
    case 'WARN':
      return 'bg-yellow-500/15 text-yellow-300';
    case 'DEBUG':
      return 'bg-blue-500/15 text-blue-300';
    default:
      return 'bg-gray-500/15 text-gray-300';
  }
};

export default LogViewer;
