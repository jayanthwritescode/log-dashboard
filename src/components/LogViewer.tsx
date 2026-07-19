import { motion } from 'framer-motion';
import { Search, Filter, Clock } from 'lucide-react';
import { useState } from 'react';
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

  const getLevelColor = (level: LogLevel) => {
    switch (level) {
      case 'INFO':
        return 'text-gray-400 bg-gray-500/10';
      case 'DEBUG':
        return 'text-blue-400 bg-blue-500/10';
      case 'WARN':
        return 'text-yellow-400 bg-yellow-500/10';
      case 'ERROR':
        return 'text-red-400 bg-red-500/10';
      case 'CRITICAL':
        return 'text-purple-400 bg-purple-500/10';
      default:
        return 'text-gray-400 bg-gray-500/10';
    }
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || log.level === severityFilter;
    const matchesService = serviceFilter === 'all' || log.service === serviceFilter;
    return matchesSearch && matchesSeverity && matchesService;
  });

  const uniqueServices = Array.from(new Set(logs.map((log) => log.service)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Live Log Viewer</h2>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{filteredLogs.length} entries</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-slate-800 border border-border rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as LogLevel | 'all')}
            className="px-3 py-2 bg-slate-800 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-accent"
          >
            <option value="all">All Levels</option>
            <option value="INFO">INFO</option>
            <option value="DEBUG">DEBUG</option>
            <option value="WARN">WARN</option>
            <option value="ERROR">ERROR</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </div>

        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-3 py-2 bg-slate-800 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-accent"
        >
          <option value="all">All Services</option>
          {uniqueServices.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-slate-900 rounded-lg border border-border overflow-hidden max-h-96 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-slate-800 sticky top-0">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-400 uppercase">Timestamp</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-400 uppercase">Level</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-400 uppercase">Service</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-400 uppercase">Message</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log, index) => (
              <motion.tr
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                onClick={() => onLogSelect(log)}
                className={`border-b border-border cursor-pointer transition-colors ${
                  selectedLog?.id === log.id ? 'bg-accent/20' : 'hover:bg-slate-800'
                }`}
              >
                <td className="px-4 py-2 text-sm text-gray-400 font-mono">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(log.level)}`}>
                    {log.level}
                  </span>
                </td>
                <td className="px-4 py-2 text-sm text-gray-300">{log.service}</td>
                <td className="px-4 py-2 text-sm text-gray-300">{log.message}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default LogViewer;
