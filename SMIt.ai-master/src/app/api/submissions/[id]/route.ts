import { NextRequest, NextResponse } from 'next/server';
import { db, schema } from '@/database';
import { eq } from 'drizzle-orm';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const report = await db
      .select()
      .from(schema.evaluationReports)
      .where(eq(schema.evaluationReports.submissionId, id))
      .limit(1);

    if (!report[0]) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    return NextResponse.json({ report: report[0] });
  } catch (error) {
    console.error('Report fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch report' }, { status: 500 });
  }
}
