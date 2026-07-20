import { motion } from 'framer-motion';

interface SummaryCardsProps {
  totalLogs: number;
  noiseFiltered: number;
  actionable: number;
  criticalIncidents: number;
}

const SummaryCards = ({ totalLogs, noiseFiltered, actionable, criticalIncidents }: SummaryCardsProps) => {
  const cards = [
    { title: 'Total logs', value: totalLogs, detail: 'Lines parsed' },
    { title: 'Noise filtered', value: noiseFiltered, detail: 'Suppressed entries' },
    { title: 'Actionable', value: actionable, detail: 'Needs review' },
    { title: 'Critical incidents', value: criticalIncidents, detail: 'Open now' },
  ];

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Metrics</h2>
        <span className="text-xs text-gray-500">Current analysis window</span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.04 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{card.title}</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              className="mt-2 text-2xl font-semibold tabular-nums text-white"
            >
              {card.value.toLocaleString()}
            </motion.p>
            <p className="mt-1 text-xs text-gray-500">{card.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SummaryCards;
