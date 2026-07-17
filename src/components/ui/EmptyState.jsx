/**
 * Friendly placeholder shown when a list/section has no data yet.
 * @param {React.ComponentType} [icon] - an icon component (e.g. from react-icons)
 * @param {string} title
 * @param {string} [description]
 * @param {React.ReactNode} [action]
 */
const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center text-center py-16 px-4">
    {Icon && (
      <div className="h-16 w-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-gray-400" />
      </div>
    )}
    <h3 className="text-lg font-bold text-ink-light dark:text-ink-dark">{title}</h3>
    {description && <p className="mt-1.5 text-sm text-ink-muted max-w-sm">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
