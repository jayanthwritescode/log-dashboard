import { motion } from 'framer-motion';
import type { HistoricalIncident } from '../types';

interface HistoricalIncidentsProps {
  incidents: HistoricalIncident[];
}

const HistoricalIncidents = ({ incidents }: HistoricalIncidentsProps) => {
  if (incidents.length === 0) {
    return (
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-white">Historical Similar Incidents</h2>
        <p className="mt-2 text-sm text-gray-500">No similar incidents found.</p>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Historical Similar Incidents</h2>
        <span className="text-xs text-gray-500">RAG correlation</span>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
        {incidents.map((incident) => (
          <div key={`${incident.title}-${incident.similarity}`} className="grid gap-3 bg-slate-900/50 p-4 md:grid-cols-[7rem_1fr_8rem] md:items-start">
            <div>
              <p className="text-2xl font-semibold tabular-nums text-white">{incident.similarity}%</p>
              <p className="text-xs text-gray-500">match</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-100">{incident.title}</h3>
              <p className="mt-2 text-sm leading-5 text-gray-400">
                <span className="text-gray-300">Cause:</span> {incident.rootCause}
              </p>
              <p className="mt-1 text-sm leading-5 text-gray-400">
                <span className="text-gray-300">Resolution:</span> {incident.resolution}
              </p>
            </div>
            <div className="md:text-right">
              <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusClass(incident.status)}`}>
                {incident.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

const getStatusClass = (status: HistoricalIncident['status']) => {
  switch (status) {
    case 'resolved':
      return 'border-green-500/30 bg-green-500/10 text-green-300';
    case 'mitigated':
      return 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300';
    default:
      return 'border-blue-500/30 bg-blue-500/10 text-blue-300';
  }
};

export default HistoricalIncidents;
