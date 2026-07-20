import { Search } from 'lucide-react';

interface HeaderProps {
  systemStatus: 'idle' | 'healthy' | 'warning' | 'critical';
}

const Header = ({ systemStatus }: HeaderProps) => {
  const status = {
    idle: { label: 'Awaiting upload', className: 'bg-gray-500' },
    healthy: { label: 'Healthy', className: 'bg-healthy' },
    warning: { label: 'Degraded', className: 'bg-warning' },
    critical: { label: 'Incident detected', className: 'bg-critical' },
  }[systemStatus];

  return (
    <header className="fixed left-64 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur max-lg:left-0">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">Production Observability</p>
        <h1 className="text-sm font-semibold text-white">Log Analysis Workspace</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search incidents, services, logs"
            className="h-9 w-72 rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-white placeholder:text-gray-500 focus:border-accent focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
          <span className={`h-2 w-2 rounded-full ${status.className}`} />
          <span className="text-xs font-medium text-gray-300">{status.label}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
