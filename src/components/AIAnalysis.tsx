import { motion } from 'framer-motion';
import { Brain, Sparkles, AlertCircle, CheckCircle, Target, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { LogEntry, AIAnalysisType } from '../types';

interface AIAnalysisProps {
  selectedLog: LogEntry | null;
}

const AIAnalysis = ({ selectedLog }: AIAnalysisProps) => {
  const [analysis, setAnalysis] = useState<AIAnalysisType | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    if (selectedLog) {
      setIsAnalyzing(true);
      setDisplayText('');
      setAnalysis(null);

      // Simulate AI analysis with typing effect
      setTimeout(() => {
        const mockAnalysis: AIAnalysisType = {
          classification: selectedLog.level === 'ERROR' || selectedLog.level === 'CRITICAL' 
            ? 'Critical Error' 
            : selectedLog.level === 'WARN' 
            ? 'Warning' 
            : 'Informational',
          noiseOrActionable: selectedLog.level === 'INFO' ? 'noise' : 'actionable',
          confidence: Math.floor(Math.random() * 15) + 85,
          reason: `Log entry from ${selectedLog.service} indicates ${selectedLog.level.toLowerCase()} condition requiring attention.`,
          likelyRootCause: selectedLog.message.includes('timeout') 
            ? 'Network latency or upstream service unavailability' 
            : selectedLog.message.includes('memory') 
            ? 'Resource exhaustion or memory leak' 
            : selectedLog.message.includes('connection') 
            ? 'Database or service connectivity issue' 
            : 'Application or infrastructure issue',
          suggestedResolution: selectedLog.level === 'CRITICAL' 
            ? 'Immediate investigation required. Check service health and restart if necessary.' 
            : selectedLog.level === 'ERROR' 
            ? 'Review error details and implement appropriate fix.' 
            : 'Monitor for patterns and consider optimization if recurring.',
          estimatedImpact: selectedLog.level === 'CRITICAL' 
            ? 'High - Service degradation or outage possible' 
            : selectedLog.level === 'ERROR' 
            ? 'Medium - May affect user experience' 
            : 'Low - Informational only',
        };

        setAnalysis(mockAnalysis);
        setIsAnalyzing(false);

        // Typing animation for the reason
        const text = mockAnalysis.reason;
        let index = 0;
        const interval = setInterval(() => {
          if (index < text.length) {
            setDisplayText(text.slice(0, index + 1));
            index++;
          } else {
            clearInterval(interval);
          }
        }, 20);

        return () => clearInterval(interval);
      }, 500);
    }
  }, [selectedLog]);

  if (!selectedLog) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-card border border-border rounded-xl p-6 mb-6"
      >
        <div className="flex items-center justify-center h-48 text-gray-400">
          <div className="text-center">
            <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Select a log entry to see AI analysis</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-accent/10 rounded-lg">
          <Brain className="w-5 h-5 text-accent" />
        </div>
        <h2 className="text-lg font-semibold text-white">AI Analysis</h2>
        {isAnalyzing && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-4 h-4 text-accent" />
          </motion.div>
        )}
      </div>

      {isAnalyzing ? (
        <div className="flex items-center justify-center h-32">
          <div className="flex items-center gap-2 text-gray-400">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 bg-accent rounded-full"
            />
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
              className="w-2 h-2 bg-accent rounded-full"
            />
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
              className="w-2 h-2 bg-accent rounded-full"
            />
            <span className="ml-2">Analyzing log entry...</span>
          </div>
        </div>
      ) : analysis ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-400">Classification</span>
              </div>
              <p className="text-white font-medium">{analysis.classification}</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-400">Type</span>
              </div>
              <p className={`font-medium ${analysis.noiseOrActionable === 'actionable' ? 'text-green-400' : 'text-gray-400'}`}>
                {analysis.noiseOrActionable === 'actionable' ? 'Actionable' : 'Noise'}
              </p>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-400">AI Reasoning</span>
              </div>
              <span className="text-sm text-accent font-medium">{analysis.confidence}% confidence</span>
            </div>
            <p className="text-gray-300">{displayText}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-warning" />
                <span className="text-sm text-gray-400">Likely Root Cause</span>
              </div>
              <p className="text-gray-300">{analysis.likelyRootCause}</p>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-healthy" />
                <span className="text-sm text-gray-400">Suggested Resolution</span>
              </div>
              <p className="text-gray-300">{analysis.suggestedResolution}</p>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-critical" />
              <span className="text-sm text-gray-400">Estimated Impact</span>
            </div>
            <p className="text-gray-300">{analysis.estimatedImpact}</p>
          </div>
        </div>
      ) : null}
    </motion.div>
  );
};

export default AIAnalysis;
