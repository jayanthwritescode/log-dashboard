import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Target, CheckCircle, ArrowRight } from 'lucide-react';

interface AIReportProps {
  report: {
    summary: string;
    impact: string;
    likelyCause: string;
    suggestedFixes: string[];
    nextSteps: string[];
  };
}

const AIReport = ({ report }: AIReportProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-accent/10 rounded-lg">
          <FileText className="w-5 h-5 text-accent" />
        </div>
        <h2 className="text-lg font-semibold text-white">AI Generated Incident Report</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Summary
          </h3>
          <p className="text-gray-300">{report.summary}</p>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Impact
          </h3>
          <p className="text-gray-300">{report.impact}</p>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-accent" />
            Likely Cause
          </h3>
          <p className="text-gray-300">{report.likelyCause}</p>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-healthy" />
            Suggested Fixes
          </h3>
          <ul className="space-y-2">
            {report.suggestedFixes.map((fix, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2 text-gray-300"
              >
                <ArrowRight className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>{fix}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-accent" />
            Next Steps
          </h3>
          <ul className="space-y-2">
            {report.nextSteps.map((step, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="flex items-start gap-2 text-gray-300"
              >
                <span className="w-6 h-6 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default AIReport;
