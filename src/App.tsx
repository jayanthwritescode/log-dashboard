import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ScenarioSelector from './components/ScenarioSelector';
import IncidentSummary from './components/IncidentSummary';
import LogViewer from './components/LogViewer';
import AIAnalysis from './components/AIAnalysis';
import IncidentClusters from './components/IncidentClusters';
import HistoricalIncidents from './components/HistoricalIncidents';
import Charts from './components/Charts';
import Timeline from './components/Timeline';
import AIReport from './components/AIReport';
import CommandSuggestions from './components/CommandSuggestions';
import { scenarios } from './data/mockData';
import type { ScenarioType, LogEntry } from './types';

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [selectedScenario, setSelectedScenario] = useState<ScenarioType>('healthy');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  const currentData = scenarios[selectedScenario];

  const getSystemStatus = () => {
    if (currentData.summary.criticalIncidents > 0) return 'critical';
    if (currentData.summary.actionable > 100) return 'warning';
    return 'healthy';
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      <Header systemStatus={getSystemStatus()} />
      
      <main className="ml-64 pt-16 p-6">
        <ScenarioSelector 
          selectedScenario={selectedScenario} 
          onScenarioChange={setSelectedScenario} 
        />
        
        <SummaryCards
          totalLogs={currentData.summary.totalLogs}
          noiseFiltered={currentData.summary.noiseFiltered}
          actionable={currentData.summary.actionable}
          criticalIncidents={currentData.summary.criticalIncidents}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <IncidentSummary incident={currentData.incidentSummary} />
          </div>
          <div>
            <AIAnalysis selectedLog={selectedLog} />
          </div>
        </div>

        <Charts chartData={currentData.chartData} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <LogViewer 
            logs={currentData.logs} 
            onLogSelect={setSelectedLog}
            selectedLog={selectedLog}
          />
          <Timeline events={currentData.timeline} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <IncidentClusters clusters={currentData.clusters} />
          <HistoricalIncidents incidents={currentData.historicalIncidents} />
        </div>

        <AIReport report={currentData.aiReport} />

        <CommandSuggestions commands={currentData.commands} />
      </main>
    </div>
  );
}

export default App;
