import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

import { getContactDraftRecipient } from "@/lib/contact-delivery";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (getContactDraftRecipient()) {
    return Response.json(
      { message: "Bitte öffnen Sie auf der Kontaktseite einen E-Mail-Entwurf an unser Büro." }, { status: 503 },
    );
  }
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Die Anfrage konnte nicht gelesen werden." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ message: "Bitte senden Sie das ausgefüllte Formular." }, { status: 400 });
  }

  const fields: Record<string, string> = Object.fromEntries(
    Object.entries(payload)
      .filter(([, value]) => typeof value === "string")
      .map(([key, value]) => [key, value.trim()]),
  );
  if (!fields.name || !fields.email || !fields.service || !fields.location || !fields.message) {
    return Response.json(
      { message: "Bitte geben Sie Name, E-Mail, Leistung, Einsatzort und Nachricht an." }, { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ message: "Bitte prüfen Sie Ihre E-Mail-Adresse." }, { status: 400 });
  }

  const directory = join(process.cwd(), "storage");
  const entry = { ...fields, createdAt: new Date().toISOString() };
  try {
    await mkdir(directory, { recursive: true });
    await appendFile(join(directory, "contact-requests.ndjson"), `${JSON.stringify(entry)}\n`, "utf8");
  } catch {
    return Response.json(
      { message: "Das Speichern ist gerade nicht möglich. Sie erreichen uns auch telefonisch." }, { status: 503 },
    );
  }
  return Response.json({ message: "Vielen Dank. Ihre Anfrage wurde gespeichert." });
}
