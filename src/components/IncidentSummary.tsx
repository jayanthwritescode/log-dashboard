import { motion } from 'framer-motion';
import { AlertTriangle, Clock, Target, CheckCircle } from 'lucide-react';
import type { IncidentSummary as IncidentSummaryType } from '../types';

interface IncidentSummaryProps {
  incident: IncidentSummaryType;
}

const IncidentSummary = ({ incident }: IncidentSummaryProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'warning':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'healthy':
        return 'bg-green-500/10 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return AlertTriangle;
      case 'warning':
        return AlertTriangle;
      case 'healthy':
        return CheckCircle;
      default:
        return AlertTriangle;
    }
  };

  const SeverityIcon = getSeverityIcon(incident.severity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{incident.title}</h2>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(incident.severity)}`}>
              <SeverityIcon className="w-4 h-4 inline mr-1" />
              {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
            </span>
            <span className="text-gray-400 text-sm">Confidence: {incident.confidence}%</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{incident.duration}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
            <Target className="w-4 h-4" />
            Root Cause
          </h3>
          <p className="text-white">{incident.rootCause}</p>

          <h3 className="text-sm font-semibold text-gray-400 mb-2 mt-4">Affected Services</h3>
          <div className="flex flex-wrap gap-2">
            {incident.affectedServices.map((service) => (
              <span
                key={service}
                className="px-3 py-1 bg-slate-700 rounded-full text-sm text-gray-300"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Recommended Actions</h3>
          <ul className="space-y-2">
            {incident.recommendations.map((rec, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2 text-gray-300"
              >
                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>{rec}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default IncidentSummary;
