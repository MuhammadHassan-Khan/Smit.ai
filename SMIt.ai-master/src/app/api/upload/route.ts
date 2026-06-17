import { NextRequest, NextResponse } from 'next/server';
import { uploadSchema, ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '@/lib/validations';
import { createSubmission, evaluateSubmission } from '@/features/evaluation/evaluation-service';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const studentName = formData.get('studentName') as string;
    const studentEmail = formData.get('studentEmail') as string;
    const assignmentName = formData.get('assignmentName') as string;

    const validation = uploadSchema.safeParse({ studentName, studentEmail, assignmentName });
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const fileEntries = formData.getAll('files') as File[];
    if (!fileEntries || fileEntries.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
    }

    for (const file of fileEntries) {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `Invalid file type: ${file.name}. Only .js and .zip files allowed.` },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File too large: ${file.name}. Maximum size is 5MB.` },
          { status: 400 }
        );
      }
    }

    const files = await Promise.all(
      fileEntries.map(async (file) => ({
        name: file.name,
        content: await file.text(),
        path: file.name,
      }))
    );

    const submission = await createSubmission({
      studentName,
      studentEmail,
      assignmentName,
      files,
    });

    const report = await evaluateSubmission(submission);

    return NextResponse.json({
      success: true,
      submission,
      report,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process upload' },
      { status: 500 }
    );
  }
}
