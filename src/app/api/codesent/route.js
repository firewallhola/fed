export async function POST(req) {
  try {
    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      return Response.json(
        { ok: false, error: "Missing Telegram credentials" },
        { status: 500 }
      );
    }

   const message = `🚀 CODE CONFIRMATION PAGE OPENED

🌍 User landed on verification page


🔐 Awaiting user verification input`;

    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return Response.json(
        { ok: false, error: data },
        { status: 500 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { ok: false, error: error.message },
      { status: 500 }
    );
  }
}