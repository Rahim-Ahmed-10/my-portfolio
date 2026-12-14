import { getTechIcon } from '../utils/techIcons';

const STACK_LAYERS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'authAndIntegrations', label: 'Auth / Integrations' },
];

/**
 * Renders a project's stack grouped by architectural layer
 * (Frontend, Backend, Database, Auth / Integrations).
 */
const StackBreakdown = ({ stackLayers, fallbackStack = [], compact = false }) => {
  const activeLayers = STACK_LAYERS.filter(
    ({ key }) => Array.isArray(stackLayers?.[key]) && stackLayers[key].length > 0
  );

  if (activeLayers.length === 0) {
    const safeFallback = Array.isArray(fallbackStack)
      ? fallbackStack.filter(Boolean)
      : [];

    if (!safeFallback.length) return null;

    return (
      <div className="flex flex-wrap gap-1.5">
        {safeFallback.map((tech, idx) => {
          const label = String(tech);
          return (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/10 text-[11px] font-mono text-slate-300"
            >
              {getTechIcon(label)}
              <span>{label}</span>
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={
        compact
          ? 'space-y-2'
          : 'grid grid-cols-1 sm:grid-cols-2 gap-3'
      }
    >
      {activeLayers.map(({ key, label }) => {
        const items = stackLayers[key].filter(Boolean).map(String);

        return (
          <div
            key={key}
            className={
              compact
                ? 'flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 text-xs leading-relaxed'
                : 'rounded-xl bg-slate-950/75 border border-white/10 p-3.5 space-y-2.5'
            }
          >
            <span
              className={
                compact
                  ? 'font-mono text-[10px] uppercase tracking-wider text-slate-400 shrink-0 sm:w-28'
                  : 'block font-mono text-[10px] uppercase tracking-widest text-cyan-400 font-medium'
              }
            >
              {label}
            </span>

            {compact ? (
              <span className="text-slate-200 text-xs font-medium">
                {items.join(', ')}
              </span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {items.map((tech, idx) => (
                  <span
                    key={`${key}-${tech}-${idx}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/90 border border-white/10 text-[11px] font-mono text-slate-200"
                  >
                    {getTechIcon(tech)}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StackBreakdown;
