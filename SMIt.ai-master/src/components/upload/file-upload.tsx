'use client';

import { useState } from 'react';
import { Upload, File, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '@/lib/validations';

interface FileUploadProps {
  onUpload: (formData: FormData) => Promise<void>;
  isUploading: boolean;
  progress: number;
}

export function FileUpload({ onUpload, isUploading, progress }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [assignmentName, setAssignmentName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const validateAndAddFiles = (newFiles: File[]) => {
    setError(null);
    const valid: File[] = [];

    for (const file of newFiles) {
      if (!ALLOWED_FILE_TYPES.includes(file.type) && !file.name.endsWith('.js') && !file.name.endsWith('.zip')) {
        setError(`Invalid file type: ${file.name}`);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        setError(`File too large: ${file.name} (max 5MB)`);
        return;
      }
      valid.push(file);
    }

    setFiles((prev) => [...prev, ...valid]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    validateAndAddFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      validateAndAddFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!studentName || !studentEmail || !assignmentName || files.length === 0) {
      setError('Please fill all fields and select files');
      return;
    }

    const formData = new FormData();
    formData.append('studentName', studentName);
    formData.append('studentEmail', studentEmail);
    formData.append('assignmentName', assignmentName);
    files.forEach((f) => formData.append('files', f));

    setError(null);
    await onUpload(formData);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="studentName" className="text-sm font-medium">Student Name</Label>
          <Input
            id="studentName"
            placeholder="e.g. Ali Khan"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            disabled={isUploading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="studentEmail" className="text-sm font-medium">Email</Label>
          <Input
            id="studentEmail"
            type="email"
            placeholder="e.g. ali@example.com"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
            disabled={isUploading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="assignmentName" className="text-sm font-medium">Assignment Name</Label>
          <Input
            id="assignmentName"
            placeholder="e.g. Calculator App"
            value={assignmentName}
            onChange={(e) => setAssignmentName(e.target.value)}
            disabled={isUploading}
          />
        </div>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 transition-all duration-300 ${
          isDragOver
            ? 'border-primary/50 bg-primary/[0.04] shadow-lg shadow-primary/5'
            : 'border-muted-foreground/20 hover:border-muted-foreground/30 hover:bg-muted/10 hover:shadow-lg hover:shadow-primary/[0.02]'
        }`}
      >
        <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${
          isDragOver ? 'bg-primary/10 ring-1 ring-primary/20 scale-110' : 'bg-gradient-to-br from-muted/50 to-muted/30 ring-1 ring-border/50'
        }`}>
          <Upload className={`h-6 w-6 transition-colors ${
            isDragOver ? 'text-primary' : 'text-muted-foreground'
          }`} />
        </div>
        <p className="mb-1 text-sm font-medium">
          {isDragOver ? 'Drop files here' : 'Drag & drop your files here'}
        </p>
        <p className="mb-4 text-xs text-muted-foreground">
          .js or .zip files (max 5MB each)
        </p>
        <div className="pointer-events-none">
          <Button variant="outline" size="sm" disabled={isUploading} tabIndex={-1}>
            Browse Files
          </Button>
        </div>
        <Input
          type="file"
          multiple
          accept=".js,.zip"
          onChange={handleFileSelect}
          className="absolute inset-0 cursor-pointer opacity-0"
          disabled={isUploading}
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Selected Files ({files.length})</p>
          <div className="space-y-1.5">
            {files.map((file, i) => (
              <div
                key={`${file.name}-${i}`}
                className="group flex items-center justify-between rounded-xl bg-gradient-to-r from-muted/20 to-transparent px-4 py-3 transition-all duration-200 hover:from-muted/30 ring-1 ring-border/30"
              >
                <div className="flex items-center gap-2.5 text-sm">
                  <File className="h-4 w-4 text-primary" />
                  <span className="font-medium">{file.name}</span>
                  <span className="text-xs text-muted-foreground">
                    ({(file.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground opacity-0 transition-all duration-200 group-hover:opacity-100 hover:text-destructive"
                  onClick={() => removeFile(i)}
                  disabled={isUploading}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2.5 rounded-xl border border-destructive/15 bg-destructive/[0.03] px-4 py-3 text-sm text-destructive shadow-sm">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {isUploading && (
        <div className="space-y-3 rounded-2xl bg-gradient-to-br from-muted/30 to-muted/10 p-6 ring-1 ring-border/50 shadow-lg">
          <Progress value={progress} className="h-2">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs text-muted-foreground">Processing</span>
              <span className="text-xs font-medium text-primary">{progress}%</span>
            </div>
          </Progress>
          <p className="text-center text-sm text-muted-foreground">
            Analyzing your code... This may take a moment.
          </p>
        </div>
      )}

      <Button
        onClick={handleSubmit}
        disabled={isUploading || files.length === 0}
        className="group relative w-full h-12 overflow-hidden text-base shadow-2xl shadow-primary/25 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0"
        size="lg"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-secondary opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="relative">{isUploading ? 'Analyzing...' : 'Submit Assignment'}</span>
      </Button>
    </div>
  );
}
