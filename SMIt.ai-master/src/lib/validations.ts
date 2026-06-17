import { z } from 'zod';

export const uploadSchema = z.object({
  studentName: z.string().min(2, 'Name must be at least 2 characters'),
  studentEmail: z.string().email('Invalid email address'),
  assignmentName: z.string().min(2, 'Assignment name is required'),
});

export const fileValidation = {
  maxSize: 5 * 1024 * 1024,
  allowedExtensions: ['.js', '.zip'],
  allowedMimeTypes: [
    'application/javascript',
    'text/javascript',
    'application/zip',
    'application/x-zip-compressed',
  ],
  requiredFiles: ['app.js', 'index.js'],
} as const;

export const ALLOWED_FILE_TYPES = [
  'application/javascript',
  'text/javascript',
  'application/zip',
  'application/x-zip-compressed',
  'application/x-zip',
];

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
