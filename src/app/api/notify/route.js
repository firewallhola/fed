export async function POST(req) {
  try {
    const body = await req.json();

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      return Response.json(
        { success: false, error: "Missing Telegram credentials" },
        { status: 500 }
      );
    }

    const text = body.message || `
📩 New Login Request

User ID: unknown
Method: OTP

Approve: https://control-k.vercel.app/admin
`;

    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return Response.json(
        { success: false, error: data },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}