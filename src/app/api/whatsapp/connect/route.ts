import { NextResponse } from 'next/server';

const EVOLUTION_API_URL =
  process.env.NEXT_PUBLIC_EVOLUTION_API_URL || 'https://pulso24-evolution-api.xdm0dg.easypanel.host';
const EVOLUTION_API_KEY =
  process.env.EVOLUTION_API_KEY || '429683C4C977415CAAFCCE10F7D57E11';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const instance = searchParams.get('instance') || 'pulso24_oficial';

  try {
    const res = await fetch(`${EVOLUTION_API_URL}/instance/connect/${instance}`, {
      method: 'GET',
      headers: {
        apikey: EVOLUTION_API_KEY,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json({ success: false, error: errorText }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({
      success: true,
      base64: data.base64 || null,
      code: data.code || null,
      pairingCode: data.pairingCode || null,
      count: data.count || 0,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
