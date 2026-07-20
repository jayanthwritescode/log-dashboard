import { motion } from 'framer-motion';
import type { IncidentSummary, LogEntry } from '../types';

interface AIAnalysisProps {
  selectedLog: LogEntry | null;
  incident: IncidentSummary;
}

const AIAnalysis = ({ selectedLog, incident }: AIAnalysisProps) => {
  const classification = selectedLog
    ? selectedLog.level === 'CRITICAL' || selectedLog.level === 'ERROR'
      ? 'Actionable production fault'
      : selectedLog.level === 'WARN'
        ? 'Potential degradation'
        : 'Low-priority signal'
    : 'Primary incident cluster';

  const impact = selectedLog
    ? selectedLog.level === 'CRITICAL'
      ? 'High - customer-facing paths may be degraded'
      : selectedLog.level === 'ERROR'
        ? 'Medium - service reliability risk'
        : 'Low - monitor for recurrence'
    : 'High - checkout traffic depends on affected services';

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">AI Investigation</p>
          <h2 className="mt-1 text-base font-semibold text-white">
            {selectedLog ? `Focused on ${selectedLog.service}` : 'Investigation summary'}
          </h2>
        </div>
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300">
          {incident.confidence}% confidence
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <InvestigationField label="Classification" value={classification} />
        <InvestigationField label="Root Cause" value={incident.rootCause} />
        <InvestigationField label="Impact" value={impact} />
        <InvestigationField
          label="Explanation"
          value={
            selectedLog
              ? `${selectedLog.level} signal from ${selectedLog.service}: ${selectedLog.message}`
              : 'Repeated failures across the same dependency indicate an infrastructure or datastore availability issue.'
          }
          wide
        />
        <InvestigationField label="Suggested Resolution" value={incident.recommendations[0]} wide />
        <div className="rounded-lg border border-border bg-slate-900/60 p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">Affected Services</p>
          <div className="flex flex-wrap gap-2">
            {incident.affectedServices.map((service) => (
              <span key={service} className="rounded-md border border-border bg-card px-2 py-1 text-xs text-gray-300">
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const InvestigationField = ({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) => (
  <div className={`rounded-lg border border-border bg-slate-900/60 p-3 ${wide ? 'xl:col-span-2' : ''}`}>
    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
    <p className="text-sm leading-5 text-gray-200">{value}</p>
  </div>
);

export default AIAnalysis;
