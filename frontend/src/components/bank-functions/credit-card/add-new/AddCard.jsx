import React from "react";
import { Link } from "react-router-dom";
import WorkspacePage from "../../../layout/WorkspacePage";

const AddCard = () => {
  const [notice, setNotice] = React.useState("");
  return (
    <WorkspacePage eyebrow="CARDS & PAYMENTS" title="Adicionar cartão" description="Cadastre um meio de pagamento na sua área de demonstração." actions={<Link className="workspace-button workspace-button-secondary" to="/credit-card"><i className="bi bi-arrow-left" /> Voltar aos cartões</Link>}>
      <div className="workspace-grid">
        <section className="workspace-card">
          <h2>Informações do cartão</h2><p>Use somente dados fictícios neste protótipo.</p>
          <form className="workspace-form card-form" onSubmit={(event) => { event.preventDefault(); setNotice("Esta é uma demonstração visual. O cartão não foi enviado nem armazenado."); }}>
            <div className="workspace-field workspace-field-full"><label htmlFor="cardholder">Nome impresso no cartão</label><input id="cardholder" placeholder="Ex.: WALISTON SANTOS" autoComplete="off" /></div>
            <div className="workspace-field workspace-field-full"><label htmlFor="card-number">Número do cartão (fictício)</label><input id="card-number" inputMode="numeric" maxLength="19" placeholder="0000 0000 0000 0000" autoComplete="off" /></div>
            <div className="workspace-field"><label htmlFor="card-expiry">Validade</label><input id="card-expiry" type="month" /></div>
            <div className="workspace-field"><label htmlFor="card-label">Apelido</label><input id="card-label" placeholder="Ex.: Cartão pessoal" /></div>
            <div className="workspace-field workspace-field-full"><button className="workspace-button" type="submit"><i className="bi bi-plus-circle" /> Validar cartão de exemplo</button></div>
          </form>
          {notice && <p className="form-feedback" role="status">{notice}</p>}
          <div className="workspace-note" style={{marginTop:18}}><i className="bi bi-shield-lock" /><div><strong>Não informe dados reais</strong><span>Este formulário ainda não possui integração com um serviço de cartões ou armazenamento seguro.</span></div></div>
        </section>
        <aside className="workspace-card card-preview-panel"><span className="workspace-overline">CARD PREVIEW</span><div className="bank-card-preview"><div className="bank-card-top"><span>SAFEST BANK</span><i className="bi bi-wifi" /></div><div className="bank-card-chip" /><strong className="bank-card-number">•••• •••• •••• 0000</strong><div className="bank-card-bottom"><span>YOUR NAME<small>TITULAR</small></span><span>MM/AA<small>VALIDADE</small></span><i className="bi bi-credit-card-2-front" /></div></div><p>A prévia é ilustrativa e não representa um cartão emitido.</p></aside>
      </div>
    </WorkspacePage>
  );
};
export default AddCard;
