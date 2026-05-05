export default function Callout({ type = 'info', icon, children }) {
  const typeMap = {
    info: { cls: 'callout-info', defaultIcon: 'ℹ️' },
    tip:  { cls: 'callout-tip',  defaultIcon: '💡' },
    warn: { cls: 'callout-warn', defaultIcon: '⚠️' },
  };
  const { cls, defaultIcon } = typeMap[type] ?? typeMap.info;

  return (
    <div className={`callout ${cls}`}>
      <span className="callout-icon">{icon ?? defaultIcon}</span>
      <div>{children}</div>
    </div>
  );
}
