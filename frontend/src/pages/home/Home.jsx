import React from "react";
import "./Home.scss";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEMO_LOGIN, useDemoAuth } from "../../auth/DemoAuthContext";

const Home = () => {
  const [identifier, setIdentifier] = React.useState(DEMO_LOGIN.email);
  const [password, setPassword] = React.useState(DEMO_LOGIN.password);
  const [error, setError] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const { login, isAuthenticated } = useDemoAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const destination = location.state?.from?.pathname || "/account";

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate("/account", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (login(identifier, password)) {
      navigate(destination, { replace: true });
      return;
    }

    setError("E-mail ou senha incorretos. Utilize as credenciais de demonstração abaixo.");
  };

  return (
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
          <form onSubmit={handleSubmit}>
            <label htmlFor="identity">Usuário ou e-mail</label>
            <div className="login-input"><i className="bi bi-person" /><input id="identity" type="text" placeholder="Digite seu usuário ou e-mail" value={identifier} onChange={(event) => setIdentifier(event.target.value)} autoComplete="username" required /></div>
            <label htmlFor="password">Senha</label>
            <div className="login-input"><i className="bi bi-lock" /><input id="password" type={showPassword ? "text" : "password"} placeholder="Digite sua senha" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /><button className="password-visibility" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}><i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"} /></button></div>
            <div className="login-options"><span><i className="bi bi-display" /> Ambiente local de demonstração</span><Link to="/recover">Esqueceu a senha?</Link></div>
            {error && <p className="login-error" role="alert"><i className="bi bi-exclamation-circle" /> {error}</p>}
            <button className="login-submit" type="submit">Acessar conta <i className="bi bi-arrow-up-right" /></button>
          </form>
          <div className="demo-credentials">
            <div className="demo-credentials-heading"><i className="bi bi-key" /><strong>Credenciais para testar</strong><span>DEMO</span></div>
            <div><small>Usuário</small><button type="button" onClick={() => setIdentifier(DEMO_LOGIN.email)}>Usar <i className="bi bi-arrow-down-left" /></button><code>{DEMO_LOGIN.email}</code></div>
            <div><small>Senha</small><button type="button" onClick={() => setPassword(DEMO_LOGIN.password)}>Usar <i className="bi bi-arrow-down-left" /></button><code>{DEMO_LOGIN.password}</code></div>
            <p>Conta fictícia, validada somente neste navegador. Não utilize senhas reais.</p>
          </div>
          <p className="signup-copy">Ainda não tem uma conta? <Link to="/register">Criar conta</Link></p>
          <div className="login-legal">Ao continuar, você concorda com nossos <Link to="/privacy">termos e política de privacidade</Link>.</div>
        </div>
      </section>
    </main>
  );
};

export default Home;
