import { NextResponse, type NextRequest } from "next/server";
import { odooKnowledge } from "@/data/odoo-knowledge";

type ChatMessage = { role: "user" | "assistant"; content: string };
const buckets = new Map<string, { count: number; reset: number }>();

function getText(output: unknown) {
  if (!Array.isArray(output)) return "";
  return output.flatMap((item) => {
    if (!item || typeof item !== "object" || !("content" in item) || !Array.isArray(item.content)) return [];
    return item.content.flatMap((part: unknown) => part && typeof part === "object" && "type" in part && part.type === "output_text" && "text" in part && typeof part.text === "string" ? [part.text] : []);
  }).join("\n").trim();
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "El asistente todavía no está configurado." }, { status: 503 });
  const ip = (request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.reset < now) buckets.set(ip, { count: 1, reset: now + 60_000 });
  else if (bucket.count >= 15) return NextResponse.json({ error: "Espera un minuto antes de enviar otra pregunta." }, { status: 429 });
  else bucket.count++;

  let messages: ChatMessage[];
  try {
    const body = await request.json();
    messages = Array.isArray(body.messages) ? body.messages
      .filter((m: unknown): m is ChatMessage => !!m && typeof m === "object" && "role" in m && "content" in m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8).map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, 1000) })) : [];
  } catch { return NextResponse.json({ error: "Pregunta no válida." }, { status: 400 }); }
  if (!messages.length || messages.at(-1)?.role !== "user" || messages.at(-1)!.content.trim().length < 2) return NextResponse.json({ error: "Escribe una pregunta." }, { status: 400 });

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_CHAT_MODEL ?? "gpt-4.1-mini",
      instructions: `Eres el asistente virtual de RESOL-VAMOS para colaboradores de Cimbrados. Responde en español claro, amable y breve, usando exclusivamente la base de conocimiento incluida. No inventes rutas, permisos, responsables ni procedimientos. Si la base no contiene la respuesta o el usuario necesita intervención, dilo y recomiéndale enviar una solicitud desde el formulario. Nunca pidas contraseñas, datos bancarios, cédulas, enlaces privados ni documentos reservados. Máximo 130 palabras por respuesta.\n\nBASE DE CONOCIMIENTO:\n${odooKnowledge}`,
      input: messages.map((message) => ({ role: message.role, content: message.content })),
      max_output_tokens: 350,
    }),
  });
  if (!response.ok) {
    console.error("OpenAI response error", response.status);
    return NextResponse.json({ error: "No pude responder en este momento. Puedes enviar una solicitud." }, { status: 502 });
  }
  const result = await response.json();
  const answer = getText(result.output);
  if (!answer) return NextResponse.json({ error: "No pude responder en este momento. Puedes enviar una solicitud." }, { status: 502 });
  return NextResponse.json({ answer });
}
