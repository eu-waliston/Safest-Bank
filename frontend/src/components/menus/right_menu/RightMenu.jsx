import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDemoAuth } from "../../../auth/DemoAuthContext";
import "./RightMenu.scss";

const RightMenu = () => {
  const [open, setOpen] = React.useState(false);
  const { logout, user } = useDemoAuth();
  const navigate = useNavigate();
  const links = [
    ["bi-shield-lock-fill", "Privacidade", "/privacy"],
    ["bi-credit-card-2-back-fill", "Cartões", "/credit-card"],
    ["bi-chat-fill", "Atendimento", "/talk-with-us"],
  ];

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <>
      <button className="settings-trigger" type="button" aria-label={open ? "Fechar configurações" : "Abrir configurações"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={open ? "bi bi-x-lg" : "bi bi-gear-fill"} />
      </button>
      {open && <button className="settings-backdrop" aria-label="Fechar configurações" onClick={() => setOpen(false)} />}
      <aside className={open ? "settings-menu settings-menu-open" : "settings-menu"} aria-label="Configurações da conta">
        <span className="settings-eyebrow">PREFERÊNCIAS</span>
        <h2>Configurações</h2>
        <div className="settings-user"><span className="settings-user-avatar">WD</span><div><strong>{user?.name || "Conta demo"}</strong><small>Modo demonstração local</small></div></div>
        {links.map(([icon, label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}><i className={`bi ${icon}`} />{label}</Link>)}
        <button className="settings-logout" type="button" onClick={handleLogout}><i className="bi bi-box-arrow-right" /> Sair da demonstração</button>
      </aside>
    </>
  );
};

export default RightMenu;
