import React from "react";
import "./LeftMenu.scss";
import { Link } from "react-router-dom";

const items = [
  ["bi-person", "account", "/account"],
  ["bi-cash-stack", "loan", "/loan"],
  ["bi-arrow-left-right", "transfer", "/transfer"],
  ["bi-credit-card-2-back", "payments", "/payments"],
  ["bi-piggy-bank-fill", "savings", "/savings"],
  ["bi-bar-chart-fill", "finance", "/finance"],
  ["bi-currency-exchange", "exchange", "/exchange"],
];

const LeftMenu = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button className="primary-menu-trigger" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={open ? "bi bi-x-lg" : "bi bi-list"} />
      </button>
      {open && <button className="menu-backdrop" aria-label="Fechar menu" onClick={() => setOpen(false)} />}
      <nav className={open ? "primary-menu primary-menu-open" : "primary-menu"} aria-label="Navegação principal">
        <div className="menu-brand"><span className="brand-mark"><i className="bi bi-shield-check" /></span><strong>Safest<span>Bank</span></strong></div>
        <div className="primary-menu-items">
          {items.map(([icon, label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}><i className={`bi ${icon}`} /><span>{label}</span></Link>)}
        </div>
        <div className="menu-caption">YOUR FINANCES, IN CONTROL.</div>
      </nav>
    </>
  );
};

export default LeftMenu;
