import React from "react";
import { Link } from "react-router-dom";
import WorkspacePage from "../../layout/WorkspacePage";

const details=[["bi-person","Nome completo","We Santos"],["bi-envelope","E-mail","we.santos@example.com"],["bi-telephone","Telefone","Não informado"],["bi-geo-alt","Endereço","Não informado"],["bi-bank","Agência","••••"],["bi-credit-card","Conta","•••• 4021"]];

const Privacy = () => (
  <WorkspacePage eyebrow="ACCOUNT & PRIVACY" title="Privacidade e dados" description="Consulte as informações associadas ao perfil demonstrativo." actions={<Link className="workspace-button" to="/edit-privacy-info"><i className="bi bi-pencil" /> Editar informações</Link>}>
    <div className="privacy-layout">
      <section className="workspace-card privacy-profile"><div className="privacy-avatar">WS</div><span className="workspace-overline">PERSONAL PROFILE</span><h2>We Santos</h2><p>Conta de demonstração</p><span className="privacy-status"><i className="bi bi-check-circle-fill" /> Perfil ilustrativo</span></section>
      <section className="workspace-card privacy-details"><div className="workspace-section-heading"><div><span className="workspace-overline">PROFILE INFORMATION</span><h2>Dados cadastrais</h2></div><i className="bi bi-shield-lock privacy-lock" /></div><div className="privacy-detail-grid">{details.map(([icon,label,value])=><div className="privacy-detail" key={label}><span><i className={`bi ${icon}`} /></span><div><small>{label}</small><strong>{value}</strong></div></div>)}</div><div className="workspace-note"><i className="bi bi-info-circle" /><div><strong>Dados fictícios</strong><span>As informações desta página são exemplos de interface, não dados cadastrais verificados.</span></div></div></section>
    </div>
    <section className="workspace-card privacy-security"><div><span className="workspace-overline">SECURITY CENTER</span><h2>Cuide da sua privacidade.</h2><p>Controles de segurança e gerenciamento de sessão serão conectados ao backend em uma próxima etapa.</p></div><i className="bi bi-shield-check" /></section>
  </WorkspacePage>
);
export default Privacy;
