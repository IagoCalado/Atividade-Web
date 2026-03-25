import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton.jsx";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <div className="card empty-state">
        <h1>404</h1>
        <h2>Página não encontrada</h2>
        <p>Verifique o endereço e tente novamente.</p>
        <PrimaryButton onClick={() => navigate(-1)}>Voltar</PrimaryButton>
        <PrimaryButton onClick={() => navigate("/")}>
          Voltar ao início
        </PrimaryButton>
        <span style={{ fontSize: '3rem' }}>😕</span>
      </div>
    </section>
  );
}
