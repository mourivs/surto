"use server";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { reservaSchema } from "@/lib/validations/reserva";

/**
 * Persistência temporária em arquivo local. O modelo de dados definitivo
 * (Épico 1.2, prisma/schema.prisma + Postgres) depende de infra que não
 * está disponível neste ambiente (sem Docker/Postgres local) — ver
 * docs/BACKLOG.md #1.2/#2.6. Trocar por `prisma.lead.create` assim que o
 * banco estiver de pé, mantendo o mesmo contrato de retorno desta action.
 */

export interface ReservaState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

async function appendLead(lead: Record<string, string>) {
  await mkdir(path.dirname(LEADS_FILE), { recursive: true });
  let leads: Record<string, string>[] = [];
  try {
    leads = JSON.parse(await readFile(LEADS_FILE, "utf-8"));
  } catch {
    leads = [];
  }
  leads.push({ ...lead, createdAt: new Date().toISOString() });
  await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function reservarAction(
  _prevState: ReservaState,
  formData: FormData,
): Promise<ReservaState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    city: String(formData.get("city") ?? ""),
    state: String(formData.get("state") ?? ""),
  };

  const parsed = reservaSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Corrige os campos marcados.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  await appendLead(parsed.data);

  return { status: "success", message: "Reserva registrada." };
}
