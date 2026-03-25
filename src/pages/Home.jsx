import { useNavigate } from 'react-router-dom'
import PrimaryButton from '../components/PrimaryButton.jsx'

export default function Home() {
  const navigate = useNavigate()

  return (
    <section className="page">
      <div className="hero">
        <div className="hero-content">
          <span className="hero-badge">Nova experiência interativa</span>
          <h1>Quiz interativo de programação</h1>
          <p className="hero-text">
            Responda perguntas, acompanhe seu progresso e veja o que
            acertou ou errou no final.
          </p>
          <div className="hero-actions">
            <PrimaryButton onClick={() => navigate('/quiz')}>
              Começar agora
            </PrimaryButton>
            <PrimaryButton variant="ghost" onClick={() => navigate('/sobre')}>
              Ver como funciona
            </PrimaryButton>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <p className="stat-label">Perguntas</p>
              <p className="stat-value">10</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Nível</p>
              <p className="stat-value">Básico</p>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <p className="hero-title">O que você vai praticar</p>
          <ul>
            <li>Conceitos básicos de HTML, CSS e JavaScript</li>
            <li>Fundamentos de React e Git</li>
            <li>Ritmo rápido e perguntas diretas</li>
          </ul>
          <div className="feature-grid">
            <div className="feature-card">
              <p className="feature-title">Resumo final</p>
              <p>Confirme seus acertos e pontos para evoluir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
