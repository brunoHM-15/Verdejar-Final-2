import { useState } from "react";

export default function Calculadora() {
  const [tamanho, setTamanho] = useState("");
  const [metodo, setMetodo] = useState("gotejamento");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState(null);

  const fatores = {
    gotejamento: 4,
    pulverizacao: 10,
    manual: 15,
  };

  function calcular() {
    if (!tamanho || !tempo) {
      alert("Preencha todos os campos!");
      return;
    }

    const fator = fatores[metodo];
    const consumoDiario = tamanho * fator;
    const consumoMensal = consumoDiario * 30;

    // Economia comparando com irrigação manual
    const consumoManual = tamanho * fatores.manual;
    const economiaDiaria = consumoManual - consumoDiario;
    const economiaMensal = economiaDiaria * 30;

    setResultado({
      consumoDiario,
      consumoMensal,
      economiaDiaria,
      economiaMensal,
    });
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>
        Calculadora Sustentável de Consumo de Água
      </h1>

      <label>Tamanho da horta (m²):</label>
      <input
        type="number"
        value={tamanho}
        onChange={(e) => setTamanho(e.target.value)}
        placeholder="Ex: 20"
        style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
      />

      <label>Método de irrigação:</label>
      <select
        value={metodo}
        onChange={(e) => setMetodo(e.target.value)}
        style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
      >
        <option value="gotejamento">Gotejamento (mais econômico)</option>
        <option value="pulverizacao">Pulverização</option>
        <option value="manual">Manual (menos econômico)</option>
      </select>

      <label>Tempo de irrigação (minutos por dia):</label>
      <input
        type="number"
        value={tempo}
        onChange={(e) => setTempo(e.target.value)}
        placeholder="Ex: 30"
        style={{ width: "100%", marginBottom: "20px", padding: "8px" }}
      />

      <button
        onClick={calcular}
        style={{
          width: "100%",
          padding: "10px",
          background: "green",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Calcular
      </button>

      {resultado && (
        <div
          style={{
            marginTop: "25px",
            padding: "15px",
            background: "#e6ffe6",
            borderRadius: "8px",
          }}
        >
          <h2>Resultados:</h2>
          <p><strong>Consumo diário:</strong> {resultado.consumoDiario} litros</p>
          <p><strong>Consumo mensal:</strong> {resultado.consumoMensal} litros</p>

          <h3>Economia usando métodos eficientes:</h3>
          <p><strong>Economia diária:</strong> {resultado.economiaDiaria} litros</p>
          <p><strong>Economia mensal:</strong> {resultado.economiaMensal} litros</p>
        </div>
      )}
    </div>
  );
}
