import { NavLink } from 'react-router-dom';
import { BarChart3, Brain, FileText, LayoutDashboard, Search, Settings, Siren } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { path: '/overview', label: 'Overview', icon: LayoutDashboard },
    { path: '/logs', label: 'Log Explorer', icon: Search },
    { path: '/incidents', label: 'Incidents', icon: Siren },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/investigation', label: 'AI Investigation', icon: Brain },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
    <aside className="fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border bg-slate-950 max-lg:hidden">
      <div className="border-b border-border p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card">
            <BarChart3 className="h-4 w-4 text-accent" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white">Log Intelligence</h1>
            <p className="text-xs text-gray-500">Observability workspace</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                      isActive
                        ? 'bg-slate-800 text-white'
                        : 'text-gray-400 hover:bg-slate-900 hover:text-gray-100'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-300">AI pipeline</span>
            <span className="h-2 w-2 rounded-full bg-healthy" />
          </div>
          <p className="mt-1 text-xs text-gray-500">Ready for investigation</p>
        </div>
      </div>
    </aside>

    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-slate-950/95 px-2 py-2 backdrop-blur lg:hidden">
      <ul className="flex justify-around gap-1">
        {menuItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] transition ${
                    isActive ? 'bg-slate-800 text-white' : 'text-gray-500'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label.split(' ')[0]}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
    </>
  );
};

export default Sidebar;
