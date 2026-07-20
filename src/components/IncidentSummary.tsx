import { motion } from 'framer-motion';
import { Clock, Server, ShieldAlert } from 'lucide-react';
import type { IncidentSummary as IncidentSummaryType, TimelineEvent } from '../types';

interface IncidentSummaryProps {
  incident: IncidentSummaryType;
  timeline?: TimelineEvent[];
}

const IncidentSummary = ({ incident, timeline = [] }: IncidentSummaryProps) => {
  const severityClass = {
    critical: 'border-red-500/30 bg-red-500/10 text-red-300',
    warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300',
    healthy: 'border-green-500/30 bg-green-500/10 text-green-300',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  }[incident.severity];

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="rounded-xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-accent" />
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">Incident Summary</p>
          </div>
          <h2 className="max-w-3xl text-lg font-semibold tracking-tight text-white">{incident.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${severityClass}`}>
            {incident.severity}
          </span>
          <span className="rounded-full border border-border bg-slate-900 px-2.5 py-1 text-xs text-gray-300">
            {incident.confidence}% confidence
          </span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
        <div className="space-y-4">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Likely root cause</p>
            <p className="text-sm leading-6 text-gray-200">{incident.rootCause}</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">Recommended action</p>
            <ul className="space-y-1.5">
              {incident.recommendations.slice(0, 3).map((recommendation) => (
                <li key={recommendation} className="text-sm leading-5 text-gray-300">
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border border-border bg-slate-900/60 p-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
              <Server className="h-3.5 w-3.5" />
              Affected services
            </div>
            <div className="flex flex-wrap gap-2">
              {incident.affectedServices.map((service) => (
                <span key={service} className="rounded-md border border-border bg-card px-2 py-1 text-xs text-gray-300">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              Timeline
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Duration</span>
                <span>{incident.duration}</span>
              </div>
              {timeline.slice(0, 3).map((event) => (
                <div key={`${event.time}-${event.message}`} className="grid grid-cols-[4rem_1fr] gap-2 text-xs">
                  <span className="font-mono text-gray-500">{event.time}</span>
                  <span className="truncate text-gray-300">{event.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default IncidentSummary;
