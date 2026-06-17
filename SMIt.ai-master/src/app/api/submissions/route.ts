import { NextRequest, NextResponse } from 'next/server';
import { getSubmissions, getStudentSubmissions } from '@/features/evaluation/evaluation-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    let submissions;
    if (email) {
      submissions = await getStudentSubmissions(email);
    } else {
      submissions = await getSubmissions();
    }

    return NextResponse.json({ submissions });
  } catch (error) {
    console.error('Submissions error:', error);
    return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}
