import { handleChallenge } from "@/lib/challenges/handle";
import { clientIp, ipSalt } from "@/lib/challenges/ip";
import { GENERIC_LATER } from "@/lib/challenges/limits";
import { neonChallengeStore } from "@/lib/challenges/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await handleChallenge(body, {
      store: neonChallengeStore(),
      ip: clientIp(request.headers),
      salt: ipSalt(),
    });
    return Response.json(result.body, { status: result.status });
  } catch {
    return Response.json({ error: GENERIC_LATER }, { status: 500 });
  }
}
