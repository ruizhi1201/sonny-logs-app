import { NextResponse } from 'next/server';
import { fetchAllLogs } from '@/lib/github';

export const revalidate = 3600;

export async function GET() {
  try {
    const logs = await fetchAllLogs();
    return NextResponse.json(logs);
  } catch (err) {
    console.error('Failed to fetch logs:', err);
    return NextResponse.json({ error: 'Failed to fetch logs' }, { status: 500 });
  }
}
