import { NextResponse } from 'next/server';

export function POST() {
  return NextResponse.json(
    { error: 'Online payments are currently unavailable.' },
    { status: 503 },
  );
}
