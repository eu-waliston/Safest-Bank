import React from "react";
import { Link } from "react-router-dom";
import WorkspacePage from "../../layout/WorkspacePage";

const EditInfo = () => {
  const [notice, setNotice] = React.useState("");
  return (
    <WorkspacePage eyebrow="ACCOUNT & PRIVACY" title="Editar informações" description="Revise seus dados cadastrais demonstrativos." actions={<Link className="workspace-button workspace-button-secondary" to="/privacy"><i className="bi bi-arrow-left" /> Voltar</Link>}>
      <section className="workspace-card profile-edit-card">
        <div className="workspace-section-heading"><div><span className="workspace-overline">PERSONAL DETAILS</span><h2>Dados pessoais</h2></div><i className="bi bi-person-vcard profile-edit-icon" /></div>
        <form className="workspace-form" onSubmit={(event) => { event.preventDefault(); setNotice("Alterações não salvas: a persistência de dados ainda será conectada ao backend."); }}>
          <div className="workspace-field"><label htmlFor="profile-name">Nome completo</label><input id="profile-name" defaultValue="We Santos" /></div>
          <div className="workspace-field"><label htmlFor="profile-email">E-mail</label><input id="profile-email" type="email" defaultValue="we.santos@example.com" /></div>
          <div className="workspace-field"><label htmlFor="profile-phone">Telefone</label><input id="profile-phone" type="tel" placeholder="(00) 00000-0000" /></div>
          <div className="workspace-field"><label htmlFor="profile-birthday">Data de nascimento</label><input id="profile-birthday" type="date" /></div>
          <div className="workspace-field workspace-field-full"><label htmlFor="profile-address">Endereço</label><input id="profile-address" placeholder="Rua, número, cidade" /></div>
          <div className="workspace-field workspace-field-full"><div className="profile-edit-actions"><button className="workspace-button" type="submit"><i className="bi bi-check2" /> Revisar alterações</button><Link className="workspace-button workspace-button-secondary" to="/privacy">Cancelar</Link></div></div>
        </form>
        {notice && <p className="form-feedback" role="status">{notice}</p>}
        <div className="workspace-note" style={{marginTop:18}}><i className="bi bi-info-circle" /><div><strong>Persistência pendente</strong><span>Esta tela ainda não envia nem atualiza dados no servidor.</span></div></div>
      </section>
    </WorkspacePage>
  );
};
export default EditInfo;
