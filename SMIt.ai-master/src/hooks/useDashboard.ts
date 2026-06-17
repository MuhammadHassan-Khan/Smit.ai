'use client';

import { useQuery } from '@tanstack/react-query';
import type { ClassAnalytics } from '@/types';

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const res = await fetch('/api/analytics');
      if (!res.ok) throw new Error('Failed to fetch analytics');
      const data = await res.json();
      return data.analytics as ClassAnalytics;
    },
    refetchInterval: 30000,
  });
}
