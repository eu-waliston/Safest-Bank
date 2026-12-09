import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const Transfer = () => {
  const [recipient,setRecipient]=React.useState("");
  const [amount,setAmount]=React.useState("");
  const [description,setDescription]=React.useState("");
  const [notice,setNotice]=React.useState("");
  return (
    <WorkspacePage eyebrow="MONEY MOVEMENT" title="Transferências" description="Prepare uma transferência e revise os dados antes de continuar.">
      <div className="transfer-layout"><section className="workspace-card transfer-form-card"><div className="workspace-section-heading"><div><span className="workspace-overline">NEW TRANSFER</span><h2>Nova transferência</h2><p>Preencha os campos usando informações fictícias.</p></div><i className="bi bi-arrow-left-right transfer-heading-icon" /></div><form className="workspace-form" onSubmit={(event)=>{event.preventDefault();setNotice("Transferência não realizada. Este protótipo não executa movimentações financeiras.");}}><div className="workspace-field workspace-field-full"><label htmlFor="transfer-recipient">Destinatário</label><input id="transfer-recipient" value={recipient} onChange={(event)=>setRecipient(event.target.value)} placeholder="Nome do destinatário" required /></div><div className="workspace-field"><label htmlFor="transfer-key">Chave ou conta</label><input id="transfer-key" placeholder="Chave Pix ou dados bancários" required /></div><div className="workspace-field"><label htmlFor="transfer-amount">Valor (R$)</label><input id="transfer-amount" type="number" min="0.01" step="0.01" value={amount} onChange={(event)=>setAmount(event.target.value)} placeholder="0,00" required /></div><div className="workspace-field workspace-field-full"><label htmlFor="transfer-description">Descrição (opcional)</label><input id="transfer-description" value={description} onChange={(event)=>setDescription(event.target.value)} placeholder="Ex.: divisão de despesas" /></div><div className="workspace-field workspace-field-full"><button className="workspace-button" type="submit"><i className="bi bi-arrow-right-circle" /> Revisar transferência</button></div></form>{notice&&<p className="form-feedback" role="status">{notice}</p>}<div className="workspace-note"><i className="bi bi-shield-lock" /><div><strong>Ambiente de demonstração</strong><span>Nenhuma transferência será enviada. Não informe chaves ou dados bancários reais.</span></div></div></section><aside className="workspace-card transfer-balance"><span className="workspace-overline">AVAILABLE BALANCE</span><div className="transfer-balance-icon"><i className="bi bi-wallet2" /></div><span>Saldo demonstrativo</span><strong>R$ 4.180,20</strong><p>O valor exibido é fictício e não representa uma conta bancária real.</p></aside></div>
    </WorkspacePage>
  );
};
export default Transfer;
