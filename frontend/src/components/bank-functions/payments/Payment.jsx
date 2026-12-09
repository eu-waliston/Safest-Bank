import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const services=[{name:"Água",detail:"Contas de saneamento",icon:"bi-droplet"},{name:"Energia",detail:"Contas de luz",icon:"bi-lightning-charge"},{name:"Gás",detail:"Distribuição de gás",icon:"bi-fire"},{name:"Compras",detail:"Compras e serviços",icon:"bi-bag"},{name:"Telefone",detail:"Recargas e telefonia",icon:"bi-phone"},{name:"Cartão",detail:"Fatura do cartão",icon:"bi-credit-card"},{name:"Seguros",detail:"Apólices e proteção",icon:"bi-shield-check"},{name:"Moradia",detail:"Aluguel e condomínio",icon:"bi-house"},{name:"Outros",detail:"Outros pagamentos",icon:"bi-three-dots"}];

const Payment = () => {
  const [selected,setSelected]=React.useState(null);
  return (
    <WorkspacePage eyebrow="PAYMENTS CENTER" title="Pagamentos" description="Organize suas contas e encontre o tipo de pagamento desejado.">
      <div className="workspace-grid-three payment-summary"><div className="workspace-stat"><span>Saldo demonstrativo</span><strong>R$ 4.180,20</strong><small>Conta principal</small></div><div className="workspace-stat"><span>Contas agendadas</span><strong>03</strong><small>Dados ilustrativos</small></div><div className="workspace-stat"><span>Pagamentos no mês</span><strong>08</strong><small>Dados ilustrativos</small></div></div>
      <section className="workspace-card payment-services"><div className="workspace-section-heading"><div><span className="workspace-overline">PAYMENT CATEGORIES</span><h2>O que você deseja pagar?</h2></div></div><div className="payment-service-grid">{services.map((service)=><button type="button" key={service.name} className={selected===service.name?"payment-service payment-service-active":"payment-service"} onClick={()=>setSelected(service.name)}><span><i className={`bi ${service.icon}`} /></span><strong>{service.name}</strong><small>{service.detail}</small></button>)}</div>{selected&&<div className="payment-selection" role="status"><i className="bi bi-check-circle" /><span><strong>{selected} selecionado.</strong> A integração para processar pagamentos ainda não está habilitada.</span></div>}</section>
    </WorkspacePage>
  );
};
export default Payment;
