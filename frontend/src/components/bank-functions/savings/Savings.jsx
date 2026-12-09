import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const Savings = () => {
  const [goal,setGoal]=React.useState("Reserva de emergência");
  const [amount,setAmount]=React.useState("15000");
  const [notice,setNotice]=React.useState("");
  const progress= Math.min(100,Math.round((Number(amount)/20000)*100));
  return (
    <WorkspacePage eyebrow="SAVINGS & GOALS" title="Sua reserva" description="Acompanhe objetivos e visualize seu progresso financeiro.">
      <section className="savings-hero"><div className="savings-hero-copy"><span className="workspace-overline">YOUR SAVINGS JOURNEY</span><h2>Pequenos passos. Grandes conquistas.</h2><p>Transforme seus planos em objetivos e acompanhe sua evolução.</p><div className="savings-amount-label">Saldo reservado</div><strong className="savings-amount">R$ 15.000,00</strong></div><div className="savings-hero-icon"><i className="bi bi-piggy-bank" /></div></section>
      <div className="workspace-grid savings-grid"><section className="workspace-card savings-goal-card"><div className="workspace-section-heading"><div><span className="workspace-overline">SAVINGS GOAL</span><h2>{goal}</h2></div><i className="bi bi-bullseye savings-goal-icon" /></div><div className="savings-progress-meta"><span>Progresso da meta</span><strong>{progress}%</strong></div><div className="savings-progress-track"><span style={{width:progress+"%"}} /></div><div className="savings-goal-values"><span>R$ 15.000 guardados</span><span>Meta: R$ 20.000</span></div><p>Valores e metas são dados de demonstração.</p></section>
      <section className="workspace-card savings-actions"><span className="workspace-overline">QUICK ACTIONS</span><h2>Movimente seus objetivos</h2><div className="savings-action-row"><span><i className="bi bi-plus-circle" /></span><div><strong>Adicionar dinheiro</strong><small>Simule um novo aporte.</small></div><button type="button" onClick={()=>setNotice("Aportes reais ainda não estão disponíveis neste protótipo.")}>Simular</button></div><div className="savings-action-row"><span><i className="bi bi-arrow-up-circle" /></span><div><strong>Resgatar saldo</strong><small>Explore a opção de resgate.</small></div><button type="button" onClick={()=>setNotice("Resgates reais ainda não estão disponíveis neste protótipo.")}>Ver opções</button></div>{notice&&<p className="form-feedback" role="status">{notice}</p>}</section></div>
    </WorkspacePage>
  );
};
export default Savings;
