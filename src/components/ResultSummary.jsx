export default function ResultSummary({ total, corretas, erradas }) {
  const percentual = total === 0 ? 0 : Math.round((corretas / total) * 100)

  return (
    <section className="card result-summary">
      <h2 className="card-title">Resumo do desempenho</h2>
      <div className="result-metrics">
        <div>
          <p className="metric-label">Percentual</p>
          <p className="metric-value">{percentual}%</p>
        </div>
        <div>
          <p className="metric-label">Corretas</p>
          <p className="metric-value">{corretas}</p>
        </div>
        <div>
          <p className="metric-label">Erradas</p>
          <p className="metric-value">{erradas}</p>
        </div>
      </div>
    </section>
  )
}
