import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PrimaryButton from '../components/PrimaryButton.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import QuestionCard from '../components/QuestionCard.jsx'

export default function Quiz({ perguntas, onFinalizar }) {
  const [indiceAtual, setIndiceAtual] = useState(0)
  const [selecionada, setSelecionada] = useState('')
  const [corretas, setCorretas] = useState(0)
  const [respostas, setRespostas] = useState([])
  const navigate = useNavigate()

  const perguntaAtual = perguntas[indiceAtual]

  const confirmarResposta = () => {
    if (!selecionada) {
      return
    }

    const acertou = selecionada === perguntaAtual.resposta
    const novasCorretas = acertou ? corretas + 1 : corretas
    const novasRespostas = [
      ...respostas,
      {
        id: perguntaAtual.id,
        pergunta: perguntaAtual.pergunta,
        respostaUsuario: selecionada,
        respostaCorreta: perguntaAtual.resposta,
        correta: acertou
      }
    ]

    if (indiceAtual === perguntas.length - 1) {
      onFinalizar({
        total: perguntas.length,
        corretas: novasCorretas,
        respostas: novasRespostas
      })
      navigate('/resultado')
      return
    }

    setCorretas(novasCorretas)
    setRespostas(novasRespostas)
    setSelecionada('')
    setIndiceAtual((anterior) => anterior + 1)
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Perguntas</p>
          <h1>Hora do quiz</h1>
        </div>
        <ProgressBar current={indiceAtual + 1} total={perguntas.length} />
      </div>

      <QuestionCard
        pergunta={perguntaAtual.pergunta}
        opcoes={perguntaAtual.opcoes}
        selecionada={selecionada}
        onSelecionar={setSelecionada}
      />

      <div className="actions">
        <PrimaryButton onClick={confirmarResposta}>
          {indiceAtual === perguntas.length - 1
            ? 'Finalizar'
            : 'Confirmar resposta'}
        </PrimaryButton>
        <PrimaryButton variant="ghost" onClick={() => navigate('/')}>
          Voltar ao início
        </PrimaryButton>
      </div>
    </section>
  )
}