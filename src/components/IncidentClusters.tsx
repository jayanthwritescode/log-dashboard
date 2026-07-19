import { motion } from 'framer-motion';
import { Layers, AlertTriangle, Clock, Server } from 'lucide-react';
import type { IncidentCluster } from '../types';

interface IncidentClustersProps {
  clusters: IncidentCluster[];
}

const IncidentClusters = ({ clusters }: IncidentClustersProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'warning':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    }
  };

  if (clusters.length === 0) {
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
        <Layers className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-white">Incident Clusters</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clusters.map((cluster, index) => (
          <motion.div
            key={cluster.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-slate-800/50 border border-border rounded-lg p-4 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-white font-semibold mb-1">Incident #{cluster.id}</h3>
                <p className="text-gray-400 text-sm">{cluster.title}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium border ${getSeverityColor(cluster.severity)}`}>
                {cluster.severity}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <AlertTriangle className="w-4 h-4 text-warning" />
                <span>{cluster.occurrences} occurrences</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="w-4 h-4 text-accent" />
                <span>{cluster.duration}</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <Server className="w-4 h-4 text-accent mt-0.5" />
                <div className="flex flex-wrap gap-1">
                  {cluster.affectedServices.slice(0, 2).map((service) => (
                    <span key={service} className="text-xs">
                      {service}
                    </span>
                  ))}
                  {cluster.affectedServices.length > 2 && (
                    <span className="text-xs">+{cluster.affectedServices.length - 2}</span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default IncidentClusters;
