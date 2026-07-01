import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>EletroRecicla</h1>

      <h2>Tema</h2>
      <p>Lixo Eletrônico</p>

      <h2>Integrantes</h2>

      <div className="integrantes">
        <div className="integrante">Mike Silva Peixoto</div>
        <div className="integrante">Miguel Liberato</div>
        <div className="integrante">Nicolas dos Santos Rios</div>
        <div className="integrante">Nyckollas Henrique</div>
        <div className="integrante">Roberth Kawê</div>
        <div className="integrante">Pedro Henrique Félix</div>
      </div>

      <h2>Turma</h2>
      <p className="turma">INF2GM</p>
    </div>
  );
}

export default App;