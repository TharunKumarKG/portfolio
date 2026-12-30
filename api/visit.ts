export async function POST(request: Request) {
  const country = request.headers.get("x-vercel-ip-country") ?? "unknown";
const { referrer, name } = await request.json().catch(() => ({}));
const from = String(referrer || "direct").slice(0, 200);
const visitor = String(name || "Anonymous").slice(0, 40);

  await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.CHAT_ID,
        text: `👀 New visit\nName: ${visitor}\nCountry: ${country}\nFrom: ${from}`,
    }),
  });
  return new Response(null, { status: 204 });
}