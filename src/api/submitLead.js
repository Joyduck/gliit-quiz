const WEBHOOK_URL = import.meta.env.VITE_GAS_WEBHOOK_URL;

export async function submitLead({ name, email, grade, typeName, answers }) {
  if (!WEBHOOK_URL) {
    console.warn("VITE_GAS_WEBHOOK_URL not set — skipping submission");
    return { ok: true, skipped: true };
  }

  await fetch(WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, grade, typeName, answers, submittedAt: new Date().toISOString() }),
  });

  return { ok: true };
}
