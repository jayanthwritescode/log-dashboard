import { motion } from 'framer-motion';

interface AIReportProps {
  report: {
    summary: string;
    impact: string;
    likelyCause: string;
    suggestedFixes: string[];
    nextSteps: string[];
  };
}

const AIReport = ({ report }: AIReportProps) => (
  <motion.section
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.22 }}
    className="rounded-xl border border-border bg-card p-5"
  >
    <div className="mb-4 flex items-center justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">Generated Report</p>
        <h2 className="mt-1 text-base font-semibold text-white">Incident brief</h2>
      </div>
      <button className="rounded-lg border border-border bg-slate-900 px-3 py-2 text-xs text-gray-300 transition hover:bg-slate-800">
        Export
      </button>
    </div>

    <div className="grid gap-3 lg:grid-cols-3">
      <ReportBlock title="Summary" value={report.summary} />
      <ReportBlock title="Impact" value={report.impact} />
      <ReportBlock title="Likely Cause" value={report.likelyCause} />
      <div className="rounded-lg border border-border bg-slate-900/60 p-4 lg:col-span-3">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">Suggested fixes</p>
        <ul className="grid gap-2 md:grid-cols-2">
          {report.suggestedFixes.map((fix) => (
            <li key={fix} className="text-sm leading-5 text-gray-300">
              {fix}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-border bg-slate-900/60 p-4 lg:col-span-3">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">Next steps</p>
        <ol className="grid gap-2 md:grid-cols-2">
          {report.nextSteps.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm leading-5 text-gray-300">
              <span className="font-mono text-xs text-gray-500">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </motion.section>
);

const ReportBlock = ({ title, value }: { title: string; value: string }) => (
  <div className="rounded-lg border border-border bg-slate-900/60 p-4">
    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">{title}</p>
    <p className="text-sm leading-6 text-gray-300">{value}</p>
  </div>
);

export default AIReport;
