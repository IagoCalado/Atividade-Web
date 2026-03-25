import { useNavigate } from 'react-router-dom'
import PrimaryButton from '../components/PrimaryButton.jsx'
import ResultSummary from '../components/ResultSummary.jsx'

export default function Resultado({ resultado, onReiniciar }) {
  const navigate = useNavigate()

  if (!resultado) {
    return (
      <section className="page">
        <div className="card empty-state">
          <h1>Nenhum resultado ainda</h1>
          <p>Responda o quiz para visualizar seu desempenho.</p>
          <PrimaryButton onClick={() => navigate('/quiz')}>
            Ir para o quiz
          </PrimaryButton>
        </div>
      </section>
    )
  }

  const erradas = resultado.total - resultado.corretas

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Seu resultado</p>
          <h1>Você concluiu o quiz</h1>
        </div>
        <div className="score-badge">
          <span>Pontuação</span>
          <strong>
            {resultado.corretas}/{resultado.total}
          </strong>
        </div>
      </div>

      <ResultSummary
        total={resultado.total}
        corretas={resultado.corretas}
        erradas={erradas}
      />

      <section className="card result-list">
        <h2 className="card-title">Respostas detalhadas</h2>
        <ul>
          {resultado.respostas.map((item) => (
            <li key={item.id} className={item.correta ? 'ok' : 'error'}>
              <div>
                <p className="question-title">{item.pergunta}</p>
                <p>
                  Sua resposta: <strong>{item.respostaUsuario}</strong>
                </p>
              </div>
              <div>
                <p>Resposta correta:</p>
                <strong>{item.respostaCorreta}</strong>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="actions">
        <PrimaryButton onClick={() => navigate('/quiz')}>
          Jogar novamente
        </PrimaryButton>
        <PrimaryButton
          variant="ghost"
          onClick={() => {
            onReiniciar()
            navigate('/')
          }}
        >
          Voltar ao início
        </PrimaryButton>
      </div>
    </section>
  )
}
