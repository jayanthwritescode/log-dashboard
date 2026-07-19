import { motion } from 'framer-motion';
import { Terminal, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CommandSuggestionsProps {
  commands: string[];
}

const CommandSuggestions = ({ commands }: CommandSuggestionsProps) => {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const copyToClipboard = (command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedCommand(command);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  if (commands.length === 0) {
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
        <Terminal className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-white">Command Suggestions</h2>
      </div>

      <div className="space-y-3">
        {commands.map((command, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-slate-900 rounded-lg p-4 border border-border"
          >
            <div className="flex items-start justify-between">
              <code className="text-sm text-green-400 font-mono flex-1 overflow-x-auto">
                {command}
              </code>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => copyToClipboard(command)}
                className="ml-3 p-2 hover:bg-slate-800 rounded transition-colors"
              >
                {copiedCommand === command ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CommandSuggestions;
