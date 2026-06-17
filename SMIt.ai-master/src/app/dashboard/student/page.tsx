'use client';

import { StudentDashboardContent } from '@/components/dashboard/student-dashboard';
import { GraduationCap } from 'lucide-react';

export default function StudentDashboardPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <div className="mb-10 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 ring-1 ring-primary/10 shadow-lg shadow-primary/5">
          <GraduationCap className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Submit assignments and view evaluation reports
          </p>
        </div>
      </div>
      <StudentDashboardContent />
    </div>
  );
}
