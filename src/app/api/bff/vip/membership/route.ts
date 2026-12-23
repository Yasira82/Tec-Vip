import { NextRequest, NextResponse } from 'next/server';
import { CONCIERGE } from '@/lib/vip/membership';
import { resolveMembership } from '@/lib/vip/server';
import { verifiedSession } from '@/lib/auth/verified-session';

// GET /api/bff/vip/membership — the premium experience surface (C-128), read-only.
// VIP is cross-cutting: it grants ELIGIBILITY; the owning apps + System enforce the
// actual value (P5). VIP owns no economic capability, cannot grant Elite recognition
// or modify Legend. Identity is derived from the signed session token
// server-side — NEVER a query param or body (P6). The owner is passed to the backend
// (the VIP read-surface). The tier ladder is VIP's definitional catalog (shown
// always); membership (currentTier) is the user's OWN data → null with no session /
// unreachable backend, never a fabricated "STANDARD" (C-135 §4). Concierge is a
// VIP-owned static config.
export async function GET(req: NextRequest) {
  const who = await verifiedSession(req.cookies);
  const { currentTier, tiers, source } = await resolveMembership(who);
  return NextResponse.json(
    { source, currentTier, tiers, concierge: CONCIERGE },
    { headers: { 'Cache-Control': 'private, max-age=60' } },
  );
}
