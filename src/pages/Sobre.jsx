export default function Sobre() {
  return (
    <section className="page">
      <div className="card">
        <p className="eyebrow">Sobre o projeto</p>
        <h1>Como o quiz funciona</h1>
        <p className="text-block">
          Este quiz foi criado com React, React Router e dados locais. As
          perguntas (10 no total) ficam em um array e cada resposta é validada na hora.
        </p>
        <div className="grid-info">
          <div>
            <h2>Componentes</h2>
            <p>Usamos componentes reutilizáveis para cabeçalho, perguntas e botões.</p>
          </div>
          <div>
            <h2>Estado</h2>
            <p>O useState guarda a pergunta atual, respostas e pontuação.</p>
          </div>
          <div>
            <h2>Fluxo</h2>
            <p>
              O usuário seleciona uma opção, confirma a resposta e o quiz avança
              até exibir o resultado final com acertos e erros.
            </p>
          </div>
          <div>
            <h2>Resumo</h2>
            <p>
              No fim, a pontuação total e as respostas detalhadas ficam visíveis
              para revisar o que foi aprendido.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
