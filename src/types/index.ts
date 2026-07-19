export type LogLevel = 'INFO' | 'DEBUG' | 'WARN' | 'ERROR' | 'CRITICAL';
export type Severity = 'info' | 'warning' | 'critical' | 'healthy';
export type ScenarioType = 'healthy' | 'database-failure' | 'auth-attack' | 'kubernetes-crash' | 'network-timeout' | 'memory-leak' | 'api-rate-limit';

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: string;
  message: string;
  pod?: string;
  namespace?: string;
}

export interface IncidentSummary {
  title: string;
  severity: Severity;
  confidence: number;
  rootCause: string;
  affectedServices: string[];
  duration: string;
  recommendations: string[];
}

export interface IncidentCluster {
  id: number;
  title: string;
  occurrences: number;
  affectedServices: string[];
  severity: Severity;
  duration: string;
}

export interface HistoricalIncident {
  similarity: number;
  title: string;
  rootCause: string;
  resolution: string;
  status: 'resolved' | 'mitigated' | 'investigating';
}

export interface AIAnalysisType {
  classification: string;
  noiseOrActionable: 'noise' | 'actionable';
  confidence: number;
  reason: string;
  likelyRootCause: string;
  suggestedResolution: string;
  estimatedImpact: string;
}

export interface ChartData {
  logsOverTime: { time: string; count: number }[];
  severityDistribution: { name: string; value: number; color: string }[];
  errorTypes: { name: string; count: number }[];
}

export interface TimelineEvent {
  time: string;
  level: LogLevel;
  message: string;
}

export interface ScenarioData {
  summary: {
    totalLogs: number;
    noiseFiltered: number;
    actionable: number;
    criticalIncidents: number;
  };
  incidentSummary: IncidentSummary;
  logs: LogEntry[];
  clusters: IncidentCluster[];
  historicalIncidents: HistoricalIncident[];
  chartData: ChartData;
  timeline: TimelineEvent[];
  commands: string[];
  aiReport: {
    summary: string;
    impact: string;
    likelyCause: string;
    suggestedFixes: string[];
    nextSteps: string[];
  };
}

export interface Scenario {
  id: ScenarioType;
  name: string;
  icon: string;
}
