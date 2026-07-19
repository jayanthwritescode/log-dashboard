import { motion } from 'framer-motion';
import { FileText, Filter, AlertTriangle, AlertOctagon } from 'lucide-react';

interface SummaryCardsProps {
  totalLogs: number;
  noiseFiltered: number;
  actionable: number;
  criticalIncidents: number;
}

const SummaryCards = ({ totalLogs, noiseFiltered, actionable, criticalIncidents }: SummaryCardsProps) => {
  const cards = [
    {
      title: 'Total Logs',
      value: totalLogs,
      icon: FileText,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-400',
    },
    {
      title: 'Noise Filtered',
      value: noiseFiltered,
      icon: Filter,
      color: 'bg-gray-500',
      bgColor: 'bg-gray-500/10',
      textColor: 'text-gray-400',
    },
    {
      title: 'Actionable',
      value: actionable,
      icon: AlertTriangle,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-500/10',
      textColor: 'text-yellow-400',
    },
    {
      title: 'Critical Incidents',
      value: criticalIncidents,
      icon: AlertOctagon,
      color: 'bg-red-500',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-card border border-border rounded-xl p-6 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{card.title}</p>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  className="text-3xl font-bold text-white mt-2"
                >
                  {card.value.toLocaleString()}
                </motion.p>
              </div>
              <div className={`p-3 rounded-lg ${card.bgColor}`}>
                <Icon className={`w-6 h-6 ${card.textColor}`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
