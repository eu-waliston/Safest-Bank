import React from "react";
import "./Register.scss";
import { Link } from "react-router-dom";

const Register = () => (
  <main className="auth-page">
    <section className="auth-aside"><Link to="/" className="auth-brand"><span className="brand-mark"><i className="bi bi-shield-check" /></span>Safest<span>Bank</span></Link><div><span className="eyebrow">A SMARTER WAY TO BANK</span><h1>Comece a construir seu próximo capítulo.</h1><p>Uma conta pensada para acompanhar seus planos, seus objetivos e o seu ritmo.</p></div><span className="auth-aside-footer">SAFEST BANK · DIGITAL FINANCE</span></section>
    <section className="auth-content"><div className="auth-form-card"><span className="eyebrow">GET STARTED</span><h2>Crie sua conta</h2><p className="auth-description">Preencha seus dados para começar.</p><form onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="register-name">Nome completo</label><input id="register-name" type="text" placeholder="Como podemos te chamar?" autoComplete="name" />
      <label htmlFor="register-account">Conta bancária</label><input id="register-account" type="text" placeholder="Número da conta" />
      <label htmlFor="register-email">E-mail</label><input id="register-email" type="email" placeholder="voce@exemplo.com" autoComplete="email" />
      <label htmlFor="register-password">Senha</label><input id="register-password" type="password" placeholder="Crie uma senha forte" autoComplete="new-password" />
      <label className="auth-consent"><input type="checkbox" /> <span>Li e concordo com os <Link to="/privacy">termos de uso e política de privacidade</Link>.</span></label>
      <button type="button" onClick={() => window.alert("O cadastro real será conectado à API na etapa de autenticação.")}>Criar conta <i className="bi bi-arrow-up-right" /></button>
    </form><p className="auth-switch">Já possui uma conta? <Link to="/">Entrar</Link></p></div></section>
  </main>
);

export default Register;
