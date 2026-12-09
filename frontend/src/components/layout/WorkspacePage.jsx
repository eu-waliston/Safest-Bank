import React from "react";
import LeftMenu from "../menus/left_menu/LeftMenu";
import RightMenu from "../menus/right_menu/RightMenu";
import "./WorkspacePage.scss";

const WorkspacePage = ({ eyebrow = "YOUR FINANCES", title, description, icon = "bi-grid", actions, children }) => {
  const [dark, setDark] = React.useState(() => window.localStorage.getItem("safest-bank-theme") === "dark");

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    window.localStorage.setItem("safest-bank-theme", next ? "dark" : "light");
  };

  return (
    <div className={dark ? "workspace-shell theme-dark" : "workspace-shell"}>
      <LeftMenu />
      <RightMenu />
      <main className="workspace-main">
        <header className="workspace-header">
          <div className="workspace-heading">
            <span className="dashboard-kicker">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="workspace-header-actions">
            {actions}
            <button type="button" className="workspace-theme-toggle" onClick={toggleTheme} aria-label="Alternar tema">
              <i className={dark ? "bi bi-sun" : "bi bi-moon-stars"} />
            </button>
            <span className="workspace-avatar">WS</span>
          </div>
        </header>
        <div className="workspace-content">
          {children}
        </div>
        <footer className="workspace-footer"><strong>Safest Bank</strong><span>Uma nova forma de cuidar do seu dinheiro.</span></footer>
      </main>
    </div>
  );
};

export default WorkspacePage;
