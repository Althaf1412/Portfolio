export default function Preloader({
  progress = 0,
  visible = false,
}) {
  if (!visible) return null;

  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div
      className="preloader"
      role="status"
      aria-live="polite"
    >
      <div className="preloader-content">
        <div className="preloader-brand">
          ALTHAF<span>.</span>
        </div>

        <div className="preloader-progress">
          <div
            className="preloader-progress-fill"
            style={{ width: `${safeProgress}%` }}
          />
        </div>

        <div className="preloader-status">
          <span>Initializing experience</span>
          <span>{Math.round(safeProgress)}%</span>
        </div>
      </div>
    </div>
  );
}