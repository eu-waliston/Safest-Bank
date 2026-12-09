import React from "react";
import "./RightMenu.scss";
import { Link } from "react-router-dom";

const RightMenu = () => {
  const [open, setOpen] = React.useState(false);
  const links = [
    ["bi-shield-lock-fill", "Privacy", "/privacy"],
    ["bi-credit-card-2-back-fill", "Credit card", "/credit-card"],
    ["bi-chat-fill", "Talk with us", "/talk-with-us"],
    ["bi-box-arrow-right", "Log out", "/"],
  ];

  return (
    <>
      <button className="settings-trigger" type="button" aria-label={open ? "Fechar configurações" : "Abrir configurações"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={open ? "bi bi-x-lg" : "bi bi-gear-fill"} />
      </button>
      {open && <button className="settings-backdrop" aria-label="Fechar configurações" onClick={() => setOpen(false)} />}
      <aside className={open ? "settings-menu settings-menu-open" : "settings-menu"} aria-label="Configurações da conta">
        <span className="settings-eyebrow">PREFERENCES</span>
        <h2>Configurações</h2>
        {links.map(([icon, label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}><i className={`bi ${icon}`} />{label}</Link>)}
      </aside>
    </>
  );
};

export default RightMenu;
