import { motion } from 'framer-motion';
import { CheckCircle, Database, Shield, Container, Network, Cpu, Zap } from 'lucide-react';
import type { ScenarioType } from '../types';

interface ScenarioSelectorProps {
  selectedScenario: ScenarioType;
  onScenarioChange: (scenario: ScenarioType) => void;
}

const ScenarioSelector = ({ selectedScenario, onScenarioChange }: ScenarioSelectorProps) => {
  const scenarios = [
    { id: 'healthy' as ScenarioType, name: 'Healthy System', icon: CheckCircle, color: 'bg-green-500' },
    { id: 'database-failure' as ScenarioType, name: 'Database Failure', icon: Database, color: 'bg-red-500' },
    { id: 'auth-attack' as ScenarioType, name: 'Authentication Attack', icon: Shield, color: 'bg-orange-500' },
    { id: 'kubernetes-crash' as ScenarioType, name: 'Kubernetes CrashLoop', icon: Container, color: 'bg-purple-500' },
    { id: 'network-timeout' as ScenarioType, name: 'Network Timeout', icon: Network, color: 'bg-blue-500' },
    { id: 'memory-leak' as ScenarioType, name: 'Memory Leak', icon: Cpu, color: 'bg-yellow-500' },
    { id: 'api-rate-limit' as ScenarioType, name: 'API Rate Limit', icon: Zap, color: 'bg-pink-500' },
  ];

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-white mb-4">Demo Scenarios</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          const isSelected = selectedScenario === scenario.id;
          
          return (
            <motion.button
              key={scenario.id}
              onClick={() => onScenarioChange(scenario.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-accent border-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-card border-border text-gray-400 hover:border-accent/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{scenario.name}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`w-2 h-2 rounded-full ${scenario.color}`}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default ScenarioSelector;
