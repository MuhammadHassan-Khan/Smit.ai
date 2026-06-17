'use client';

import { InstructorDashboardContent } from '@/components/dashboard/instructor-dashboard';
import { BarChart3 } from 'lucide-react';

export default function InstructorDashboardPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="mb-10 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 ring-1 ring-primary/10 shadow-lg shadow-primary/5">
          <BarChart3 className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Instructor Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Monitor class performance and student progress
          </p>
        </div>
      </div>
      <InstructorDashboardContent />
    </div>
  );
}
