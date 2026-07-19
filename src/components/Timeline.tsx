import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import type { TimelineEvent } from '../types';

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline = ({ events }: TimelineProps) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'INFO':
        return 'bg-gray-400';
      case 'DEBUG':
        return 'bg-blue-400';
      case 'WARN':
        return 'bg-yellow-400';
      case 'ERROR':
        return 'bg-red-400';
      case 'CRITICAL':
        return 'bg-purple-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <Clock className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-white">Timeline</h2>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
        <div className="space-y-4">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-10"
            >
              <div className={`absolute left-2 top-1 w-4 h-4 rounded-full border-2 border-card ${getLevelColor(event.level)}`} />
              <div className="bg-slate-800/50 rounded-lg p-3 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-400 font-mono">{event.time}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(event.level)} bg-opacity-10`}>
                    {event.level}
                  </span>
                </div>
                <p className="text-sm text-gray-300">{event.message}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Timeline;
