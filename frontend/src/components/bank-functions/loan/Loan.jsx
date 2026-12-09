import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const loanTypes = [{id:"personal",name:"Crédito pessoal",detail:"Para seus planos e projetos.",icon:"bi-person"},{id:"home",name:"Crédito imobiliário",detail:"Um passo mais perto da sua casa.",icon:"bi-house"},{id:"auto",name:"Crédito para veículo",detail:"Mobilidade para o seu dia a dia.",icon:"bi-car-front"}];

const Loan = () => {
  const [selected,setSelected] = React.useState("personal");
  const [amount,setAmount] = React.useState("10000");
  const [term,setTerm] = React.useState("24");
  const [notice,setNotice] = React.useState("");
  return (
    <WorkspacePage eyebrow="CREDIT & PLANNING" title="Crédito e empréstimos" description="Conheça modalidades e explore uma simulação demonstrativa.">
      <section className="loan-intro-banner"><div><span className="workspace-overline">PLAN YOUR NEXT STEP</span><h2>Seus planos merecem espaço para crescer.</h2><p>Compare modalidades de crédito em um ambiente de demonstração.</p></div><i className="bi bi-rocket-takeoff" /></section>
      <div className="loan-type-grid">{loanTypes.map((item)=><button type="button" className={selected===item.id?"loan-type-option loan-type-selected":"loan-type-option"} key={item.id} onClick={()=>setSelected(item.id)}><i className={`bi ${item.icon}`} /><strong>{item.name}</strong><span>{item.detail}</span><small>{selected===item.id?"Selecionado":"Selecionar modalidade"}</small></button>)}</div>
      <section className="workspace-card loan-simulator"><div><span className="workspace-overline">SIMULATOR</span><h2>Monte sua simulação</h2><p>Os campos abaixo não representam uma proposta de crédito.</p></div><form className="workspace-form" onSubmit={(event)=>{event.preventDefault();setNotice("Simulação demonstrativa. Nenhuma proposta foi enviada ou análise de crédito realizada.");}}><div className="workspace-field"><label htmlFor="loan-amount">Valor desejado (R$)</label><input id="loan-amount" type="number" min="100" step="100" value={amount} onChange={(event)=>setAmount(event.target.value)} /></div><div className="workspace-field"><label htmlFor="loan-term">Prazo desejado</label><select id="loan-term" value={term} onChange={(event)=>setTerm(event.target.value)}><option value="12">12 meses</option><option value="24">24 meses</option><option value="36">36 meses</option><option value="48">48 meses</option></select></div><div className="workspace-field workspace-field-full"><button className="workspace-button" type="submit"><i className="bi bi-calculator" /> Gerar simulação demonstrativa</button></div></form>{notice&&<p className="form-feedback" role="status">{notice}</p>}<div className="workspace-note"><i className="bi bi-info-circle" /><div><strong>Sem oferta financeira real</strong><span>Não há análise de crédito, taxa contratual ou contratação disponível neste protótipo.</span></div></div></section>
    </WorkspacePage>
  );
};
export default Loan;
