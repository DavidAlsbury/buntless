const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Buntless <noreply@yellowbrickfoundry.com>";
const DEFAULT_TO = "dalsbury@icloud.com";

export interface NotifyResult {
  sent: boolean;
  skipped: boolean;
  id?: string;
  reason?: string;
}

export interface NotifyEventInput {
  category:
    | "Build Submission"
    | "Derby Waitlist"
    | "Bird Dog Nomination"
    | "Coach Application"
    | "Owner's Box Lead";
  subject: string;
  headline: string;
  fields: Array<{ label: string; value: string }>;
  replyTo?: string;
}

const globalForNotify = globalThis as unknown as {
  __buntlessNotifyFetch?: typeof fetch | null;
};

export function setNotifyFetchForTests(fetchImpl: typeof fetch | null): void {
  globalForNotify.__buntlessNotifyFetch = fetchImpl;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlBody(input: NotifyEventInput): string {
  const rows = input.fields
    .map(
      (f) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #DED4C0;font-family:monospace;font-size:12px;font-weight:700;color:#1F4E3D;text-transform:uppercase;width:190px;vertical-align:top;">
          ${escapeHtml(f.label)}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #DED4C0;font-family:sans-serif;font-size:14px;color:#1C2421;">
          ${escapeHtml(f.value)}
        </td>
      </tr>`
    )
    .join("");

  return `
  <div style="background:#FAF6EE;padding:24px;font-family:sans-serif;color:#1C2421;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:2px solid #1F4E3D;border-radius:12px;overflow:hidden;">
      <div style="background:#1F4E3D;padding:18px 22px;border-bottom:3px solid #C9A24B;">
        <div style="font-family:monospace;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#E2C374;">
          BUNTLESS FRONT OFFICE ALERT &bull; ${escapeHtml(input.category)}
        </div>
        <h1 style="margin:6px 0 0;font-family:Georgia,serif;font-size:22px;color:#FAF6EE;">
          ${escapeHtml(input.headline)}
        </h1>
      </div>
      <div style="padding:18px 22px;">
        <table style="width:100%;border-collapse:collapse;">
          ${rows}
        </table>
      </div>
      <div style="background:#F2EBDC;padding:12px 22px;font-family:monospace;font-size:11px;color:#4E5B55;">
        buntless.com &bull; Yellow Brick Foundry &bull; Persisted to Supabase
      </div>
    </div>
  </div>`;
}

function buildTextBody(input: NotifyEventInput): string {
  const lines = input.fields.map((f) => `${f.label}: ${f.value}`).join("\n");
  return `BUNTLESS FRONT OFFICE ALERT — ${input.category}\n${input.headline}\n\n${lines}\n\nhttps://buntless.com`;
}

export async function sendBuntlessAlert(
  input: NotifyEventInput,
  options?: {
    apiKey?: string;
    from?: string;
    to?: string;
    fetchImpl?: typeof fetch;
  }
): Promise<NotifyResult> {
  const injectedFetch =
    options?.fetchImpl ?? globalForNotify.__buntlessNotifyFetch ?? null;
  const isTest =
    process.env.VITEST === "true" || process.env.NODE_ENV === "test";

  // Stay deterministic in unit tests unless a mock fetchImpl is explicitly supplied
  if (isTest && !injectedFetch) {
    return { sent: false, skipped: true, reason: "test_mode_skipped" };
  }

  const apiKey = (options?.apiKey ?? process.env.RESEND_API_KEY ?? "").trim();
  if (!apiKey) {
    return { sent: false, skipped: true, reason: "missing_resend_api_key" };
  }

  const from = (
    options?.from ??
    process.env.BUNTLESS_NOTIFY_FROM ??
    DEFAULT_FROM
  ).trim();
  const to = (
    options?.to ??
    process.env.BUNTLESS_NOTIFY_TO ??
    DEFAULT_TO
  ).trim();

  const fetchFn = injectedFetch ?? fetch;

  try {
    const res = await fetchFn(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: input.subject,
        html: buildHtmlBody(input),
        text: buildTextBody(input),
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return {
        sent: false,
        skipped: false,
        reason: `resend_http_${res.status}:${errText.slice(0, 140)}`,
      };
    }

    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return { sent: true, skipped: false, id: data.id };
  } catch (err) {
    return {
      sent: false,
      skipped: false,
      reason: err instanceof Error ? err.message : "resend_network_error",
    };
  }
}
