"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export function ChatWidget({ whatsappNumber }: { whatsappNumber: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: "¡Hola! Soy el asistente de RESOL-VAMOS. Pregúntame cómo realizar un proceso en Odoo." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncHash = () => { if (window.location.hash === "#asistente") setOpen(true); };
    syncHash(); window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  async function ask(event: FormEvent) {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    const next = [...messages, { role: "user" as const, content: question }];
    setMessages(next); setInput(""); setLoading(true);
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
      const data = await response.json();
      setMessages((current) => [...current, { role: "assistant", content: response.ok ? data.answer : data.error ?? "No pude responder. Inténtalo nuevamente." }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: "No pude conectarme. Puedes enviar una solicitud en el formulario." }]);
    } finally { setLoading(false); }
  }

  const whatsappText = encodeURIComponent("Hola, necesito ayuda con Odoo. Mi área es: ");
  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${cleanNumber}?text=${whatsappText}`;

  return <>
    {open && <section className="chat-panel" id="asistente" aria-label="Asistente virtual">
      <header className="chat-header"><div className="chat-agent"><span className="chat-avatar"><Image src="/resol-vamos-adviser.png" alt="Asesora virtual" fill sizes="48px" /></span><div><strong>Asistente RESOL-VAMOS</strong><small><i /> En línea</small></div></div><button type="button" onClick={() => setOpen(false)} aria-label="Cerrar asistente"><X size={20} /></button></header>
      <div className="chat-messages" aria-live="polite">{messages.map((message, index) => <div key={index} className={`chat-message ${message.role}`}>{message.content}</div>)}{loading && <div className="chat-message assistant chat-typing"><span /><span /><span /></div>}<div ref={endRef} /></div>
      <form className="chat-form" onSubmit={ask}><label className="sr-only" htmlFor="chat-question">Escribe tu pregunta</label><textarea id="chat-question" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} maxLength={1000} rows={2} placeholder="Escribe tu pregunta sobre Odoo..." /><button type="submit" disabled={loading || !input.trim()} aria-label="Enviar pregunta"><Send size={19} /></button></form>
      <p className="chat-note"><Bot size={13} /> Responde con la guía interna. No compartas datos sensibles.</p>
    </section>}
    <div className="floating-actions">
      <a className={`floating-whatsapp${cleanNumber ? "" : " unconfigured"}`} href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp" title={cleanNumber ? "Consultar por WhatsApp" : "WhatsApp pendiente de configurar"}><MessageCircle size={25} fill="currentColor" /></a>
      <button className="floating-chat" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="asistente"><span className="floating-agent"><Image src="/resol-vamos-adviser.png" alt="" fill sizes="58px" /></span><span><strong>¿Necesitas ayuda?</strong><small>Pregúntale al asistente</small></span></button>
    </div>
  </>;
}
