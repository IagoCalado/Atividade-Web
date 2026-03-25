import { NavLink } from 'react-router-dom'

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-dot" aria-hidden="true" />
        <div>
          <p className="brand-title">Quiz de Programação</p>
          <p className="brand-subtitle">Aprenda com perguntas</p>
        </div>
      </div>
      <nav className="nav">
        <NavLink
          className={({ isActive }) =>
            `nav-link${isActive ? ' active' : ''}`
          }
          to="/"
          end
        >
          Início
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `nav-link${isActive ? ' active' : ''}`
          }
          to="/quiz"
        >
          Quiz
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `nav-link${isActive ? ' active' : ''}`
          }
          to="/resultado"
        >
          Resultado
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `nav-link${isActive ? ' active' : ''}`
          }
          to="/sobre"
        >
          Sobre
        </NavLink>
      </nav>
    </header>
  )
}
