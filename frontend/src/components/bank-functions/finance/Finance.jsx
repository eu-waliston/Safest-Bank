import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const months = [{name:"Jan",income:68,expense:42},{name:"Fev",income:82,expense:48},{name:"Mar",income:58,expense:37},{name:"Abr",income:91,expense:56},{name:"Mai",income:74,expense:44},{name:"Jun",income:96,expense:52}];
const activity = [{name:"Mercado Central",category:"Alimentação",amount:"- R$ 150,00",icon:"bi-basket2"},{name:"Safest Security",category:"Serviços",amount:"- R$ 89,90",icon:"bi-shield-check"},{name:"Depósito mensal",category:"Poupança",amount:"+ R$ 500,00",icon:"bi-piggy-bank"},{name:"Conta de energia",category:"Moradia",amount:"- R$ 120,00",icon:"bi-lightning"}];

const Finance = () => (
  <WorkspacePage eyebrow="FINANCIAL INTELLIGENCE" title="Visão financeira" description="Uma visão geral para entender como seu dinheiro se movimenta.">
    <div className="workspace-grid-three finance-stats"><div className="workspace-stat"><span>Saldo disponível</span><strong>R$ 4.180,20</strong><small><i className="bi bi-arrow-up-right" /> +8,4% no período</small></div><div className="workspace-stat"><span>Receitas no mês</span><strong>R$ 5.100,00</strong><small>Valores demonstrativos</small></div><div className="workspace-stat"><span>Despesas no mês</span><strong>R$ 919,80</strong><small>Valores demonstrativos</small></div></div>
    <section className="workspace-card finance-chart-card"><div className="workspace-section-heading"><div><span className="workspace-overline">CASH FLOW</span><h2>Receitas e despesas</h2><p>Comparativo ilustrativo dos últimos seis meses.</p></div><div className="finance-legend"><span><i className="legend-income" /> Receitas</span><span><i className="legend-expense" /> Despesas</span></div></div><div className="finance-chart">{months.map((month) => <div className="finance-month" key={month.name}><div className="finance-bars"><span className="finance-bar-income" style={{height:month.income+"%"}} /><span className="finance-bar-expense" style={{height:month.expense+"%"}} /></div><small>{month.name}</small></div>)}</div></section>
    <section className="workspace-card finance-activity-card"><div className="workspace-section-heading"><div><span className="workspace-overline">RECENT ACTIVITY</span><h2>Movimentações recentes</h2></div><span className="finance-demo-label">DEMONSTRAÇÃO</span></div>{activity.map((item) => <div className="finance-activity-row" key={item.name}><span className="finance-activity-icon"><i className={`bi ${item.icon}`} /></span><span><strong>{item.name}</strong><small>{item.category}</small></span><b className={item.amount.startsWith("+")?"finance-positive":""}>{item.amount}</b></div>)}</section>
  </WorkspacePage>
);
export default Finance;
