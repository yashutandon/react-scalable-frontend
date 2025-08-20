import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'in-stock':
        return 'default';
      case 'inactive':
      case 'out-of-stock':
        return 'destructive';
      case 'pending':
      case 'low-stock':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'in-stock':
        return 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'inactive':
      case 'out-of-stock':
        return 'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400';
      case 'pending':
      case 'low-stock':
        return 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-900/20 dark:text-amber-400';
      default:
        return '';
    }
  };

  return (
    <Badge
      variant={getStatusVariant(status)}
      className={cn(
        getStatusColor(status),
        'capitalize font-medium',
        className
      )}
    >
      {status.replace('-', ' ')}
    </Badge>
  );
}