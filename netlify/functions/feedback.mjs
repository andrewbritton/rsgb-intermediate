// Question reports ("I think this answer is wrong / confusing") and feature suggestions.
// Everything is kept in the Netlify Blobs store "feedback"; Andy reads it in the app's inbox.
//
// Environment variables (set in Netlify, never in code):
//   NTFY_TOPIC    optional. ntfy topic to ping when something new arrives. No topic, no ping.
//   NTFY_TOKEN    optional. ntfy access token, if the topic is protected.
//   NTFY_SERVER   optional. Defaults to https://ntfy.sh
//   ADMIN_USERS   optional. Comma-separated usernames who see the inbox. Defaults to "andy".
//
// Keys:  r/<user>/<question key>   one report per person per question (a second report updates it)
//        i/<time>-<user>           a feature suggestion
//        t/<user>                  thank-you messages waiting for that person
import { getStore } from "@netlify/blobs";
import { readSession } from "../lib/session.js";

const MAX_PER_DAY = 25;
const clip = (s, n) => String(s ?? "").slice(0, n);
const admins = () => (process.env.ADMIN_USERS || "andy").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
const day = () => new Date().toISOString().slice(0, 10);

async function ping(title, body, tags) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;
  const headers = { Title: title.replace(/[^\x20-\x7e]/g, ""), Tags: tags, Priority: "default", Click: `${process.env.URL || ""}/?open=inbox` };
  if (process.env.NTFY_TOKEN) headers.Authorization = `Bearer ${process.env.NTFY_TOKEN}`;
  try {
    await fetch(`${(process.env.NTFY_SERVER || "https://ntfy.sh").replace(/\/$/, "")}/${encodeURIComponent(topic)}`, { method: "POST", headers, body });
  } catch { /* a missed ping is fine: it's still in the inbox */ }
}

export default async req => {
  const secret = process.env.SITE_PASSWORD;
  const user = secret && await readSession(req, secret);
  if (!user) return Response.json({ error: "login" }, { status: 401 });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const text = await req.text();
  if (text.length > 20_000) return Response.json({ error: "too big" }, { status: 413 });
  let b; try { b = JSON.parse(text); } catch { return Response.json({ error: "bad json" }, { status: 400 }); }
  const store = getStore({ name: "feedback", consistency: "strong" });
  const isAdmin = admins().includes(user);
  const no = () => Response.json({ error: "not allowed" }, { status: 403 });

  // App start: any thank-yous waiting for this person (cleared once collected), and the inbox count for Andy.
  if (b.action === "hello") {
    const thanks = (await store.get(`t/${user}`, { type: "json" })) || [];
    if (thanks.length) await store.delete(`t/${user}`);
    let unread = 0;
    if (isAdmin) {
      const { blobs } = await store.list();
      for (const x of blobs) if (/^[ri]\//.test(x.key)) { const m = (await store.getMetadata(x.key))?.metadata; if (m?.status === "new") unread++; }
    }
    return Response.json({ thanks, admin: isAdmin, unread }, { headers: { "cache-control": "no-store" } });
  }

  if (b.action === "report" || b.action === "idea") {
    const rate = `rate/${user}/${day()}`;
    const used = (await store.get(rate, { type: "json" })) || 0;
    if (used >= MAX_PER_DAY) return Response.json({ error: "Thanks! That's plenty for today." }, { status: 429 });
    await store.setJSON(rate, used + 1);
    const now = Date.now();
    if (b.action === "report") {
      const q = b.q || {};
      const item = {
        type: "report", user, at: now, status: "new", reason: clip(b.reason, 60), note: clip(b.note, 1000), version: clip(b.version, 10),
        q: { key: clip(q.key, 60), code: clip(q.code, 10), text: clip(q.text, 600), options: (q.options || []).slice(0, 4).map(o => ({ t: clip(o.t, 300), ok: !!o.ok })), picked: clip(q.picked, 300), explain: clip(q.explain, 1200) },
      };
      const key = `r/${user}/${item.q.key.replace(/[^a-zA-Z0-9:_-]/g, "_")}`;
      await store.setJSON(key, item, { metadata: { status: "new" } });
      await ping(`${user}: ${item.reason || "question report"}`, `${item.q.code} · ${item.q.text.slice(0, 120)}${item.note ? `\n"${item.note.slice(0, 200)}"` : ""}`, "triangular_flag_on_post");
    } else {
      const item = { type: "idea", user, at: now, status: "new", text: clip(b.text, 2000), value: clip(b.value, 40), version: clip(b.version, 10) };
      if (!item.text.trim()) return Response.json({ error: "empty" }, { status: 400 });
      await store.setJSON(`i/${now}-${user}`, item, { metadata: { status: "new" } });
      await ping(`${user} suggests a feature`, `${item.text.slice(0, 300)}${item.value ? `\n(${item.value})` : ""}`, "bulb");
    }
    return Response.json({ ok: true });
  }

  // Andy's inbox
  if (b.action === "list") {
    if (!isAdmin) return no();
    const { blobs } = await store.list();
    const items = [];
    for (const x of blobs) if (/^[ri]\//.test(x.key)) { const v = await store.get(x.key, { type: "json" }); if (v) items.push({ id: x.key, ...v }); }
    items.sort((a, b2) => (b2.status === "new") - (a.status === "new") || b2.at - a.at);
    return Response.json({ items }, { headers: { "cache-control": "no-store" } });
  }
  if (b.action === "resolve") {
    if (!isAdmin) return no();
    const id = clip(b.id, 200);
    if (!/^[ri]\//.test(id)) return no();
    const item = await store.get(id, { type: "json" });
    if (!item) return Response.json({ error: "gone" }, { status: 404 });
    const status = ["fixed", "no-problem", "new"].includes(b.status) ? b.status : item.status;
    const reply = clip(b.reply, 600);
    const thank = b.thank !== false && (status === "fixed" || reply) && status !== "new";
    Object.assign(item, { status, reply: reply || item.reply || "", resolvedAt: Date.now() });
    await store.setJSON(id, item, { metadata: { status } });
    if (thank && item.user) {
      const list = (await store.get(`t/${item.user}`, { type: "json" })) || [];
      list.push({ type: item.type, status, code: item.q?.code || "", text: item.type === "report" ? item.q?.text?.slice(0, 140) : item.text?.slice(0, 140), reply, at: Date.now() });
      await store.setJSON(`t/${item.user}`, list.slice(-20));
    }
    return Response.json({ ok: true, item: { id, ...item } });
  }
  return Response.json({ error: "unknown action" }, { status: 400 });
};

export const config = { path: "/api/feedback" };
