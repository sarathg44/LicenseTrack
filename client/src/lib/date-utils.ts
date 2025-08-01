import { format, formatDistanceToNow, isPast, differenceInDays } from "date-fns";

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, "dd MMM yyyy");
}

export function formatDateRelative(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
}

export function getDaysUntilExpiry(date: Date | string): number {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  return differenceInDays(dateObj, today);
}

export function getExpiryStatus(date: Date | string): {
  status: 'active' | 'expiring' | 'expired';
  message: string;
  color: string;
} {
  const daysUntil = getDaysUntilExpiry(date);
  
  if (daysUntil < 0) {
    return {
      status: 'expired',
      message: `Expired ${Math.abs(daysUntil)} days ago`,
      color: 'text-red-600'
    };
  }
  
  if (daysUntil <= 90) {
    return {
      status: 'expiring',
      message: `Expires in ${daysUntil} days`,
      color: 'text-amber-600'
    };
  }
  
  return {
    status: 'active',
    message: `Expires in ${daysUntil} days`,
    color: 'text-green-600'
  };
}
