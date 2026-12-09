import React from "react";
import "./Account.scss";
import LeftMenu from "../../components/menus/left_menu/LeftMenu";
import RightMenu from "../../components/menus/right_menu/RightMenu";
import { Link } from "react-router-dom";
import { useDemoAuth } from "../../auth/DemoAuthContext";

const transactions = [
  { name: "Mercado Central", category: "Alimentação · Hoje, 14:32", amount: "- R$ 128,90", icon: "bi-basket2", type: "expense" },
  { name: "Salário", category: "Renda · Hoje, 09:10", amount: "+ R$ 4.850,00", icon: "bi-wallet2", type: "income" },
  { name: "Spotify Premium", category: "Assinatura · Ontem", amount: "- R$ 21,90", icon: "bi-music-note-beamed", type: "expense" },
  { name: "Transferência recebida", category: "Pix · 07 dez, 18:45", amount: "+ R$ 250,00", icon: "bi-arrow-down-left", type: "income" },
];

const Account = () => {
  const { user } = useDemoAuth();
  const [dark, setDark] = React.useState(() => window.localStorage.getItem("safest-bank-theme") === "dark");
  const [balanceVisible, setBalanceVisible] = React.useState(true);
  const firstName = user?.name?.split(" ")[0] || "visitante";
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    window.localStorage.setItem("safest-bank-theme", next ? "dark" : "light");
  };

  return (
    <div className={dark ? "account-shell theme-dark" : "account-shell"}>
      <LeftMenu />
      <RightMenu />
      <main className="dashboard">
        <header className="dashboard-header">
          <div><span className="dashboard-kicker">OVERVIEW · DEMO</span><h1>Seu painel financeiro</h1><p>Bem-vindo de volta, {firstName} 👋</p></div>
          <div className="header-actions"><button className="icon-action" onClick={toggleTheme} aria-label="Alternar tema"><i className={dark ? "bi bi-sun" : "bi bi-moon-stars"} /></button><button className="notification-action" aria-label="Notificações"><i className="bi bi-bell" /><span /></button><div className="avatar">WD</div></div>
        </header>
        <div className="dashboard-demo-banner"><i className="bi bi-info-circle" /><span>Você está usando uma conta local de demonstração. Os dados financeiros exibidos são fictícios.</span></div>
        <section className="dashboard-grid">
          <article className="balance-card">
            <div className="balance-top"><span>Saldo total disponível</span><button onClick={() => setBalanceVisible(!balanceVisible)} aria-label="Mostrar ou ocultar saldo"><i className={balanceVisible ? "bi bi-eye" : "bi bi-eye-slash"} /></button></div>
            <div className="balance-value">{balanceVisible ? "R$ 4.180,20" : "••••••••"}</div>
            <div className="balance-foot"><span><i className="bi bi-arrow-up-right" /> +8,4% neste mês</span><span>Conta principal</span></div>
            <div className="balance-decoration" />
          </article>
          <article className="metric-card"><div className="metric-icon income-icon"><i className="bi bi-graph-up-arrow" /></div><span>Entradas do mês</span><strong>R$ 5.100,00</strong><small><i className="bi bi-arrow-up-right" /> 12,8% vs. mês anterior</small></article>
          <article className="metric-card"><div className="metric-icon expense-icon"><i className="bi bi-graph-down-arrow" /></div><span>Saídas do mês</span><strong>R$ 919,80</strong><small><i className="bi bi-arrow-down-right" /> 3,2% vs. mês anterior</small></article>
        </section>
        <section className="dashboard-content">
          <article className="content-card transactions-card">
            <div className="section-heading"><div><span className="dashboard-kicker">ACTIVITY</span><h2>Transações recentes</h2></div><Link to="/finance">Ver movimentações <i className="bi bi-arrow-right" /></Link></div>
            <div className="transaction-list">{transactions.map((item) => <div className="transaction-row" key={item.name}><div className="transaction-symbol"><i className={`bi ${item.icon}`} /></div><div className="transaction-description"><strong>{item.name}</strong><span>{item.category}</span></div><strong className={item.type === "income" ? "transaction-income" : "transaction-expense"}>{item.amount}</strong></div>)}</div>
          </article>
          <article className="content-card quick-card"><span className="dashboard-kicker">SHORTCUTS</span><h2>Ações rápidas</h2><div className="quick-actions"><Link to="/transfer"><i className="bi bi-arrow-left-right" /><span>Transferir</span></Link><Link to="/payments"><i className="bi bi-upc-scan" /><span>Pagar</span></Link><Link to="/credit-card"><i className="bi bi-credit-card" /><span>Cartões</span></Link><Link to="/savings"><i className="bi bi-piggy-bank" /><span>Guardar</span></Link></div><div className="security-note"><i className="bi bi-shield-check" /><div><strong>Sua segurança importa</strong><span>Revise suas configurações de privacidade.</span><Link to="/privacy">Ver configurações</Link></div></div></article>
        </section>
        <footer className="dashboard-footer">Safest Bank <span>Uma nova forma de cuidar do seu dinheiro.</span></footer>
      </main>
    </div>
  );
};

export default Account;
