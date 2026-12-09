import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const Exchange = () => {
  const [amount, setAmount] = React.useState("100");
  const [from, setFrom] = React.useState("BRL");
  const [to, setTo] = React.useState("USD");
  const rates = { BRL: 1, USD: 5.2, EUR: 5.65 };
  const converted = Number(amount || 0) * rates[from] / rates[to];
  const symbols = { BRL: "R$", USD: "US$", EUR: "€" };
  return (
    <WorkspacePage eyebrow="GLOBAL MONEY" title="Câmbio" description="Explore uma conversão de moedas em uma interface simples e intuitiva.">
      <div className="workspace-grid exchange-layout">
        <section className="workspace-card exchange-card">
          <span className="workspace-overline">CURRENCY CONVERTER</span><h2>Converter moedas</h2><p>Escolha as moedas e informe o valor desejado.</p>
          <div className="exchange-input-block"><label htmlFor="exchange-amount">Você envia</label><div className="exchange-control"><input id="exchange-amount" type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} /><select aria-label="Moeda de origem" value={from} onChange={(event) => setFrom(event.target.value)}><option value="BRL">BRL · Real</option><option value="USD">USD · Dólar</option><option value="EUR">EUR · Euro</option></select></div></div>
          <div className="exchange-swap"><i className="bi bi-arrow-down-up" /><span>CONVERSÃO ESTIMADA</span></div>
          <div className="exchange-input-block"><label htmlFor="exchange-result">Você recebe</label><div className="exchange-result" id="exchange-result">{symbols[to]} {Number.isFinite(converted) ? converted.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}) : "0,00"}<select aria-label="Moeda de destino" value={to} onChange={(event) => setTo(event.target.value)}><option value="BRL">BRL · Real</option><option value="USD">USD · Dólar</option><option value="EUR">EUR · Euro</option></select></div></div>
          <div className="workspace-note"><i className="bi bi-info-circle" /><div><strong>Cotação ilustrativa</strong><span>Taxas fixas de demonstração, sem atualização em tempo real e sem execução de câmbio.</span></div></div>
        </section>
        <aside className="workspace-card exchange-aside"><div className="exchange-globe"><i className="bi bi-globe2" /></div><span className="workspace-overline">CROSS-BORDER FINANCE</span><h2>Seu dinheiro não precisa ter fronteiras.</h2><p>Compare moedas e visualize estimativas antes de planejar suas operações internacionais.</p><div className="exchange-currency-row"><span><b>BRL</b><small>Real brasileiro</small></span><i className="bi bi-arrow-left-right" /><span><b>USD</b><small>Dólar americano</small></span></div></aside>
      </div>
    </WorkspacePage>
  );
};
export default Exchange;
