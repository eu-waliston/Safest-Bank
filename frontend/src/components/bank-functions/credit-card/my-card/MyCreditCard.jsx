import React from "react";
import { Link } from "react-router-dom";
import WorkspacePage from "../../../layout/WorkspacePage";

const MyCreditCard = () => {
  const [cardVisible, setCardVisible] = React.useState(true);
  return (
    <WorkspacePage eyebrow="CARDS & PAYMENTS" title="Seus cartões" description="Gerencie seus cartões e acompanhe seus meios de pagamento." icon="bi-credit-card">
      <div className="workspace-grid">
        <section className="workspace-card card-management-card">
          <div className="workspace-section-heading"><div><span className="workspace-overline">MAIN CARD</span><h2>Cartão principal</h2></div><span className="card-status"><i className="bi bi-check-circle-fill" /> Ativo</span></div>
          {cardVisible ? <div className="bank-card-preview"><div className="bank-card-top"><span>SAFEST BANK</span><i className="bi bi-wifi" /></div><div className="bank-card-chip" /><strong className="bank-card-number">•••• •••• •••• 4829</strong><div className="bank-card-bottom"><span>WE SANTOS<small>TITULAR</small></span><span>09/28<small>VALIDADE</small></span><i className="bi bi-credit-card-2-front" /></div></div> : <div className="empty-card-state"><i className="bi bi-credit-card-2-front" /><strong>Nenhum cartão vinculado</strong><span>Adicione um cartão para visualizar aqui.</span></div>}
          <div className="card-management-actions"><button className="workspace-button workspace-button-secondary" type="button" onClick={() => setCardVisible(!cardVisible)}>{cardVisible ? "Remover da demonstração" : "Restaurar cartão de exemplo"}</button><Link className="workspace-button" to="/new-card"><i className="bi bi-plus-lg" /> Adicionar cartão</Link></div>
          <div className="workspace-note"><i className="bi bi-info-circle" /><div><strong>Ambiente demonstrativo</strong><span>O cartão exibido é fictício. Nenhum cartão real está vinculado ou pode ser removido por esta tela.</span></div></div>
        </section>
        <aside className="workspace-card card-benefits-card"><span className="workspace-overline">CARD BENEFITS</span><h2>Controle em um só lugar.</h2><p>Organize seus meios de pagamento com uma experiência simples e centralizada.</p><div className="card-benefit"><i className="bi bi-shield-lock" /><div><strong>Privacidade</strong><span>Dados sensíveis não são exibidos.</span></div></div><div className="card-benefit"><i className="bi bi-sliders" /><div><strong>Gestão simplificada</strong><span>Visualize e organize seus cartões.</span></div></div></aside>
      </div>
    </WorkspacePage>
  );
};
export default MyCreditCard;
