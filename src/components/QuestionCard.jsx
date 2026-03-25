export default function QuestionCard({
  pergunta,
  opcoes,
  selecionada,
  onSelecionar
}) {
  return (
    <section className="card question-card">
      <h2 className="card-title">{pergunta}</h2>
      <div className="options">
        {opcoes.map((opcao) => (
          <button
            key={opcao}
            type="button"
            className={`option ${selecionada === opcao ? 'is-selected' : ''}`}
            onClick={() => onSelecionar(opcao)}
          >
            {opcao}
          </button>
        ))}
      </div>
    </section>
  )
}
