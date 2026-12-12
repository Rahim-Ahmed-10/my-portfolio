import { getTechIcon } from '../utils/techIcons';

const STACK_LAYERS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'authAndIntegrations', label: 'Auth / Integrations' }
];

/**
 * Renders a project's stack grouped by architectural layer (Frontend, Backend, Database, Auth/Integrations).
 */
const StackBreakdown = ({ stackLayers, fallbackStack = [], compact = false }) => {
  const activeLayers = STACK_LAYERS.filter(
    ({ key }) => Array.isArray(stackLayers?.[key]) && stackLayers[key].length > 0
  );

  if (activeLayers.length === 0) {
    if (!fallbackStack.length) return null;
    return (
      <div className="flex flex-wrap gap-1.5">
        {fallbackStack.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/10 text-[11px] font-mono text-slate-300"
          >
            {getTechIcon(tech)}
            <span>{tech}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={compact ? 'space-y-2' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
      {activeLayers.map(({ key, label }) => (
        <div
          key={key}
          className={
            compact
              ? 'flex items-baseline gap-2 text-[11px] leading-snug'
              : 'rounded-xl bg-slate-900/60 border border-white/10 p-3 space-y-2'
          }
        >
          <span
            className={
              compact
                ? 'font-mono text-[10px] uppercase tracking-wider text-slate-400 shrink-0 w-24'
                : 'block font-mono text-[10px] uppercase tracking-wider text-cyan-400 font-semibold'
            }
          >
            {label}
          </span>

          {compact ? (
            <span className="text-slate-200 font-medium">
              {stackLayers[key].join(', ')}
            </span>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {stackLayers[key].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 border border-white/10 text-xs font-mono text-slate-200"
                >
                  {getTechIcon(tech)}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StackBreakdown;
