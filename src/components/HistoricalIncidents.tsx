import { motion } from 'framer-motion';
import { History, Target, CheckCircle, TrendingUp } from 'lucide-react';
import type { HistoricalIncident } from '../types';

interface HistoricalIncidentsProps {
  incidents: HistoricalIncident[];
}

const HistoricalIncidents = ({ incidents }: HistoricalIncidentsProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-500/10 text-green-400 border-green-500/30';
      case 'mitigated':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'investigating':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    }
  };

  if (incidents.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <History className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-white">Similar Historical Incidents (RAG)</h2>
      </div>

      <div className="space-y-3">
        {incidents.map((incident, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.01, x: 4 }}
            className="bg-slate-800/50 border border-border rounded-lg p-4 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-lg font-bold text-white">{incident.similarity}%</span>
                  <span className="text-sm text-gray-400">Match</span>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(incident.status)}`}>
                {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
              </span>
            </div>

            <h3 className="text-white font-semibold mb-2">{incident.title}</h3>

            <div className="space-y-2">
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <Target className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>
                  <span className="text-gray-300">Root Cause:</span> {incident.rootCause}
                </span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <CheckCircle className="w-4 h-4 text-healthy mt-0.5 flex-shrink-0" />
                <span>
                  <span className="text-gray-300">Resolution:</span> {incident.resolution}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HistoricalIncidents;
