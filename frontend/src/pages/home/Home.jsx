import React from "react";
import "./Home.scss";
import { Link } from "react-router-dom";

const Home = () => (
  <main className="login-page">
    <section className="login-showcase">
      <div className="login-brand"><span className="brand-mark"><i className="bi bi-shield-check" /></span><span>Safest<span className="brand-light">Bank</span></span></div>
      <div className="showcase-copy">
        <span className="eyebrow">YOUR MONEY. YOUR FUTURE.</span>
        <h1>Banking that moves <em>with you.</em></h1>
        <p>Uma experiência financeira mais simples, inteligente e segura para acompanhar seus próximos passos.</p>
        <div className="showcase-proof"><span><i className="bi bi-lock-fill" /> Privacy first</span><span><i className="bi bi-lightning-charge-fill" /> Made for modern life</span></div>
      </div>
      <div className="showcase-orbit orbit-one" /><div className="showcase-orbit orbit-two" />
      <span className="showcase-footer">SAFEST BANK · DIGITAL FINANCE</span>
    </section>
    <section className="login-panel">
      <div className="login-card">
        <span className="eyebrow">WELCOME BACK</span>
        <h2>Entre na sua conta</h2>
        <p className="login-subtitle">Acesse seu espaço financeiro.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="identity">Usuário ou e-mail</label>
          <div className="login-input"><i className="bi bi-person" /><input id="identity" type="text" placeholder="Digite seu usuário ou e-mail" autoComplete="username" /></div>
          <label htmlFor="password">Senha</label>
          <div className="login-input"><i className="bi bi-lock" /><input id="password" type="password" placeholder="Digite sua senha" autoComplete="current-password" /></div>
          <div className="login-options"><span><i className="bi bi-shield-check" /> Conexão protegida</span><Link to="/recover">Esqueceu a senha?</Link></div>
          <button className="login-submit" type="button" onClick={() => window.alert("A autenticação real será implementada na próxima etapa. Esta demonstração ainda não valida credenciais.")}>Acessar conta <i className="bi bi-arrow-up-right" /></button>
        </form>
        <p className="signup-copy">Ainda não tem uma conta? <Link to="/register">Criar conta</Link></p>
        <div className="login-legal">Ao continuar, você concorda com nossos <Link to="/privacy">termos e política de privacidade</Link>.</div>
      </div>
    </section>
  </main>
);

export default Home;
