"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, ChevronLeft, ChevronRight, Send, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const suggestedQuestions = [
  "¿Cómo creo una cotización nueva?",
  "¿Cómo solicito autorización de descuento?",
  "¿Dónde consulto una orden de producción?",
  "¿Cómo hago una solicitud de compra?",
  "¿Cómo solicito transporte?",
  "¿Qué datos debo enviar para reportar un error?",
];

function WhatsAppIcon() {
  return <svg className="whatsapp-logo" viewBox="0 0 32 32" aria-hidden="true">
    <path fill="currentColor" d="M16 2.4A13.2 13.2 0 0 0 4.65 22.33L2.4 29.6l7.47-2.18A13.2 13.2 0 1 0 16 2.4Zm0 23.96c-2.1 0-4.04-.61-5.68-1.67l-.41-.25-4.43 1.3 1.33-4.31-.27-.43A10.75 10.75 0 1 1 16 26.36Z" />
    <path fill="currentColor" d="M22.05 18.4c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.38-.51-2.63-1.62a9.86 9.86 0 0 1-1.82-2.27c-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.15 1.12-1.15 2.74 0 1.62 1.18 3.18 1.34 3.4.16.22 2.32 3.55 5.62 4.98.79.34 1.4.54 1.88.69.79.25 1.5.22 2.07.13.63-.09 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.63-.38Z" />
  </svg>;
}

export function ChatWidget({ whatsappNumber }: { whatsappNumber: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: "¡Hola! Soy el asistente de RESOL-VAMOS. Pregúntame cómo realizar un proceso en Odoo." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncHash = () => { if (window.location.hash === "#asistente") setOpen(true); };
    syncHash(); window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  async function sendQuestion(questionValue: string) {
    const question = questionValue.trim();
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

  function ask(event: FormEvent) {
    event.preventDefault();
    void sendQuestion(input);
  }

  function moveSuggestions(direction: number) {
    suggestionsRef.current?.scrollBy({ left: direction * 220, behavior: "smooth" });
  }

  const whatsappText = encodeURIComponent("Hola, necesito ayuda con Odoo. Mi área es: ");
  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${cleanNumber}?text=${whatsappText}`;

  return <>
    {open && <section className="chat-panel" id="asistente" role="dialog" aria-modal="true" aria-label="Asistente virtual">
      <header className="chat-header"><div className="chat-agent"><span className="chat-avatar"><Image src="/resol-vamos-bot.png" alt="Asistente virtual RESOL-VAMOS" fill sizes="48px" /></span><div><strong>Asistente RESOL-VAMOS</strong><small><i /> En línea</small></div></div><button type="button" onClick={() => setOpen(false)} aria-label="Cerrar asistente"><X size={20} /></button></header>
      <div className="chat-messages" aria-live="polite">{messages.map((message, index) => <div key={index} className={`chat-message ${message.role}`}>{message.content}</div>)}{loading && <div className="chat-message assistant chat-typing"><span /><span /><span /></div>}<div ref={endRef} /></div>
      <div className="chat-suggestions" aria-label="Preguntas frecuentes sugeridas">
        <div className="chat-suggestions-heading"><span>Preguntas frecuentes</span><div><button type="button" onClick={() => moveSuggestions(-1)} aria-label="Ver preguntas anteriores"><ChevronLeft size={16} /></button><button type="button" onClick={() => moveSuggestions(1)} aria-label="Ver más preguntas"><ChevronRight size={16} /></button></div></div>
        <div className="chat-suggestions-track" ref={suggestionsRef}>{suggestedQuestions.map((question) => <button type="button" key={question} onClick={() => void sendQuestion(question)} disabled={loading}>{question}</button>)}</div>
      </div>
      <form className="chat-form" onSubmit={ask}><label className="sr-only" htmlFor="chat-question">Escribe tu pregunta</label><textarea id="chat-question" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} maxLength={1000} rows={2} placeholder="Escribe tu pregunta sobre Odoo..." /><button type="submit" disabled={loading || !input.trim()} aria-label="Enviar pregunta"><Send size={19} /></button></form>
      <p className="chat-note"><Bot size={13} /> Responde con la guía interna. No compartas datos sensibles.</p>
    </section>}
    <div className="floating-actions">
      <a className={`floating-whatsapp${cleanNumber ? "" : " unconfigured"}`} href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp" title={cleanNumber ? "Consultar por WhatsApp" : "WhatsApp pendiente de configurar"}><WhatsAppIcon /></a>
      <button className="floating-chat" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="asistente"><span className="floating-agent"><Image src="/resol-vamos-bot.png" alt="" fill sizes="58px" /></span><span><strong>¿Necesitas ayuda?</strong><small>Pregúntale al asistente</small></span></button>
    </div>
  </>;
}
