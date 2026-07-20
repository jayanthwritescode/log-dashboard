import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, CheckCircle2, FileText, Loader2, UploadCloud } from 'lucide-react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import IncidentSummary from './components/IncidentSummary';
import LogViewer from './components/LogViewer';
import AIAnalysis from './components/AIAnalysis';
import HistoricalIncidents from './components/HistoricalIncidents';
import Charts from './components/Charts';
import AIReport from './components/AIReport';
import { scenarios } from './data/mockData';
import type { LogEntry } from './types';

const loadingSteps = [
  'Parsing Logs...',
  'Generating Embeddings...',
  'Finding Similar Incidents...',
  'Running AI Classification...',
  'Generating Report...',
];

function App() {
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isUploaded, setIsUploaded] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingStep, setLoadingStep] = useState('Preparing analysis...');

  const currentData = scenarios['database-failure'];
  const selectedFile = 'checkout-api-prod-2026-07-20.log';

  const systemStatus = useMemo(() => {
    if (!isUploaded) return 'idle';
    if (currentData.summary.criticalIncidents > 0) return 'critical';
    if (currentData.summary.actionable > 100) return 'warning';
    return 'healthy';
  }, [currentData.summary.actionable, currentData.summary.criticalIncidents, isUploaded]);

  useEffect(() => {
    if (!isProcessing) return;

    const timers = [
      window.setTimeout(() => setLoadingStep(loadingSteps[0]), 160),
      window.setTimeout(() => setLoadingStep(loadingSteps[1]), 460),
      window.setTimeout(() => setLoadingStep(loadingSteps[2]), 760),
      window.setTimeout(() => setLoadingStep(loadingSteps[3]), 1060),
      window.setTimeout(() => setLoadingStep(loadingSteps[4]), 1360),
      window.setTimeout(() => {
        setIsUploaded(true);
        setIsProcessing(false);
      }, 1720),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [isProcessing]);

  const handleMockUpload = () => {
    setLoadingStep('Preparing analysis...');
    setIsProcessing(true);
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl shadow-black/20"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg border border-border bg-slate-900 p-2">
              <Loader2 className="h-4 w-4 animate-spin text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Analyzing log file</p>
              <p className="text-xs text-gray-400">{selectedFile}</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={loadingStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="mb-4 text-sm text-gray-200"
            >
              {loadingStep}
            </motion.p>
          </AnimatePresence>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              initial={{ width: '8%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.72, ease: 'easeInOut' }}
              className="h-full rounded-full bg-accent"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isUploaded) {
    return (
      <div className="min-h-screen bg-background px-5 py-10 text-white">
        <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-gray-300">
                <Activity className="h-3.5 w-3.5 text-accent" />
                AI-powered observability
              </div>
              <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Analyze production logs without leaving the incident workflow.
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-6 text-gray-400">
                Upload a log export to classify errors, identify likely root cause, correlate similar incidents, and generate a concise investigation report.
              </p>
            </div>

            <div>
              <motion.button
                type="button"
                onClick={handleMockUpload}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  handleMockUpload();
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.995 }}
                className="group w-full rounded-xl border border-dashed border-slate-600 bg-card p-8 text-left transition hover:border-accent/70 hover:bg-slate-800/70"
              >
                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-slate-900">
                  <UploadCloud className="h-5 w-5 text-accent" />
                </div>
                <p className="text-base font-medium text-white">Drop log file here or click to upload</p>
                <p className="mt-2 text-sm text-gray-400">Supported formats: .log, .txt, .json, .csv</p>
                <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-healthy" />
                  Mock upload enabled for local analysis preview
                </div>
              </motion.button>

              <div className="mt-4 rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <h2 className="text-sm font-medium text-gray-200">Recent analyses</h2>
                </div>
                <p className="mt-3 text-sm text-gray-500">No analyses yet.</p>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Sidebar />
      <Header systemStatus={systemStatus} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="ml-64 px-6 pb-8 pt-20 max-lg:ml-0"
      >
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route
            path="/overview"
            element={
              <div className="mx-auto max-w-7xl space-y-5">
                <UploadStatus fileName={selectedFile} />
                <IncidentSummary incident={currentData.incidentSummary} timeline={currentData.timeline} />
                <SummaryCards
                  totalLogs={currentData.summary.totalLogs}
                  noiseFiltered={currentData.summary.noiseFiltered}
                  actionable={currentData.summary.actionable}
                  criticalIncidents={currentData.summary.criticalIncidents}
                />
                <Charts chartData={currentData.chartData} />
                <LogViewer
                  logs={currentData.logs}
                  onLogSelect={setSelectedLog}
                  selectedLog={selectedLog}
                />
                <AIAnalysis selectedLog={selectedLog} incident={currentData.incidentSummary} />
                <HistoricalIncidents incidents={currentData.historicalIncidents} />
                <AIReport report={currentData.aiReport} />
              </div>
            }
          />
          <Route
            path="/logs"
            element={
              <LogViewer
                logs={currentData.logs}
                onLogSelect={setSelectedLog}
                selectedLog={selectedLog}
              />
            }
          />
          <Route
            path="/incidents"
            element={
              <div className="mx-auto max-w-7xl space-y-5">
                <IncidentSummary incident={currentData.incidentSummary} timeline={currentData.timeline} />
                <HistoricalIncidents incidents={currentData.historicalIncidents} />
              </div>
            }
          />
          <Route path="/reports" element={<AIReport report={currentData.aiReport} />} />
          <Route
            path="/investigation"
            element={<AIAnalysis selectedLog={selectedLog} incident={currentData.incidentSummary} />}
          />
          <Route
            path="/settings"
            element={
              <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-5">
                <h2 className="text-base font-semibold text-white">Settings</h2>
                <p className="mt-2 text-sm text-gray-400">Workspace preferences and integrations will appear here.</p>
              </div>
            }
          />
          <Route path="*" element={<Navigate to="/overview" replace />} />
        </Routes>
      </motion.main>
    </div>
  );
}

const UploadStatus = ({ fileName }: { fileName: string }) => (
  <section className="rounded-xl border border-border bg-card p-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">Upload Status</p>
        <div className="mt-2 flex items-center gap-2">
          <FileText className="h-4 w-4 text-accent" />
          <h2 className="text-sm font-medium text-white">{fileName}</h2>
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
          Analysis complete
        </span>
        <span className="text-gray-500">12.4 MB · 18,402 lines</span>
      </div>
    </div>
  </section>
);

export default App;
