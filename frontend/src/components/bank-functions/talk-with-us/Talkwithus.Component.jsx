import React from "react";
import WorkspacePage from "../../layout/WorkspacePage";

const TalkWithUs = () => {
  const [message,setMessage]=React.useState("");
  const [messages,setMessages]=React.useState([{id:1,from:"support",text:"Olá! Este é o espaço de demonstração do atendimento Safest Bank. Como podemos ajudar?"}]);
  const sendMessage=(event)=>{event.preventDefault();if(!message.trim())return;setMessages((current)=>[...current,{id:Date.now(),from:"user",text:message.trim()}]);setMessage("");};
  return (
    <WorkspacePage eyebrow="HELP & SUPPORT" title="Central de atendimento" description="Um espaço para tirar dúvidas e encontrar orientação.">
      <section className="workspace-card support-card"><div className="support-card-header"><div className="support-agent"><span><i className="bi bi-headset" /></span><div><strong>Atendimento Safest</strong><small><i className="bi bi-circle-fill" /> Demonstração local</small></div></div><span className="support-protocol">PROTOCOLO #SB-2026</span></div><div className="support-chat" aria-live="polite">{messages.map((item)=><div key={item.id} className={item.from==="user"?"support-message support-message-user":"support-message"}><span>{item.text}</span><small>{item.from==="user"?"Você":"Safest Bank"}</small></div>)}</div><form className="support-composer" onSubmit={sendMessage}><input value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="Digite sua mensagem..." aria-label="Sua mensagem" /><button className="workspace-button" type="submit" disabled={!message.trim()}><i className="bi bi-send-fill" /> Enviar</button></form><div className="workspace-note"><i className="bi bi-info-circle" /><div><strong>Atendimento simulado</strong><span>As mensagens ficam apenas nesta sessão do navegador e não são enviadas a uma equipe real.</span></div></div></section>
    </WorkspacePage>
  );
};
export default TalkWithUs;
