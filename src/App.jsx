import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import AppHeader from './components/AppHeader.jsx'
import Home from './pages/Home.jsx'
import Quiz from './pages/Quiz.jsx'
import Resultado from './pages/Resultado.jsx'
import Sobre from './pages/Sobre.jsx'
import NotFound from './pages/NotFound.jsx'
import { perguntas } from './data/perguntas.js'

function App() {
  const [resultado, setResultado] = useState(null)

  const handleFinalizar = (dados) => {
    setResultado(dados)
  }

  const handleReiniciar = () => {
    setResultado(null)
  }

  return (
    <div className="app">
      <AppHeader />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/quiz"
            element={<Quiz perguntas={perguntas} onFinalizar={handleFinalizar} />}
          />
          <Route
            path="/resultado"
            element={
              <Resultado resultado={resultado} onReiniciar={handleReiniciar} />
            }
          />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
