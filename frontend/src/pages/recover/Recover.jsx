import React from "react";
import { Link } from "react-router-dom";
import "./Recover.scss";

const Recover = () => (
  <main className="recovery-page">
    <Link to="/" className="recovery-brand"><span className="brand-mark"><i className="bi bi-shield-check" /></span>Safest<span>Bank</span></Link>
    <section className="recovery-card">
      <div className="recovery-icon"><i className="bi bi-envelope-lock" /></div>
      <span className="eyebrow">ACCOUNT RECOVERY</span>
      <h1>Vamos recuperar seu acesso.</h1>
      <p>Informe o e-mail associado à sua conta. As instruções de recuperação serão enviadas para ele.</p>
      <form onSubmit={(event) => event.preventDefault()}><label htmlFor="recovery-email">E-mail cadastrado</label><input id="recovery-email" type="email" placeholder="voce@exemplo.com" autoComplete="email" /><button type="button" onClick={() => window.alert("O fluxo de recuperação será conectado ao serviço de autenticação na próxima etapa.")}>Enviar instruções <i className="bi bi-arrow-right" /></button></form>
      <Link className="recovery-back" to="/"><i className="bi bi-arrow-left" /> Voltar para o login</Link>
    </section>
    <span className="recovery-footer">SAFEST BANK · YOUR SECURITY MATTERS</span>
  </main>
);

export default Recover;
