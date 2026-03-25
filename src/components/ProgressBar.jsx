export default function ProgressBar({ current, total }) {
  const percentage = total === 0 ? 0 : Math.round((current / total) * 100)

  return (
    <div className="progress">
      <div className="progress-label">
        <span>Progresso</span>
        <span>
          {current}/{total}
        </span>
      </div>
      <div className="progress-track" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
