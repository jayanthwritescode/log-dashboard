import { motion } from 'framer-motion';
import { Search, Bell, User, Activity } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  systemStatus: 'healthy' | 'warning' | 'critical';
}

const Header = ({ systemStatus }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = () => {
    switch (systemStatus) {
      case 'healthy':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
      default:
        return 'bg-green-500';
    }
  };

  const getStatusText = () => {
    switch (systemStatus) {
      case 'healthy':
        return 'All Systems Operational';
      case 'warning':
        return 'Degraded Performance';
      case 'critical':
        return 'Critical Issues Detected';
      default:
        return 'All Systems Operational';
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-64 right-0 h-16 bg-card border-b border-border flex items-center justify-between px-6 z-40"
    >
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-white">AI Log Intelligence Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search logs, incidents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-slate-800 border border-border rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-accent w-64"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </motion.button>

        <div className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg border border-border">
          <Activity className={`w-4 h-4 ${getStatusColor()}`} />
          <span className="text-sm text-gray-300">{getStatusText()}</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
