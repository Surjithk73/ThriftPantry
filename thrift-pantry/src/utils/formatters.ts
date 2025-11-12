import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatDate = (date: string | Date): string => {
  try {
    if (!date) return 'N/A';
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(parsedDate.getTime())) return 'Invalid Date';
    return format(parsedDate, 'MMM dd, yyyy');
  } catch (error) {
    console.error('Error formatting date:', error, date);
    return 'Invalid Date';
  }
};

export const formatTime = (date: string | Date): string => {
  try {
    if (!date) return 'N/A';
    
    // If it's a simple time string like "18:00", just format it
    if (typeof date === 'string' && /^\d{1,2}:\d{2}$/.test(date)) {
      const [hours, minutes] = date.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    
    // Otherwise parse as ISO date
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(parsedDate.getTime())) return 'Invalid Time';
    return format(parsedDate, 'h:mm a');
  } catch (error) {
    console.error('Error formatting time:', error, date);
    return 'Invalid Time';
  }
};

export const formatDateTime = (date: string | Date): string => {
  try {
    if (!date) return 'N/A';
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(parsedDate.getTime())) return 'Invalid DateTime';
    return format(parsedDate, 'MMM dd, yyyy h:mm a');
  } catch (error) {
    console.error('Error formatting datetime:', error, date);
    return 'Invalid DateTime';
  }
};

export const formatRelativeTime = (date: string | Date): string => {
  try {
    if (!date) return 'N/A';
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(parsedDate.getTime())) return 'Invalid Time';
    return formatDistanceToNow(parsedDate, { addSuffix: true });
  } catch (error) {
    console.error('Error formatting relative time:', error, date);
    return 'Invalid Time';
  }
};

export const formatDistance = (distance: number): string => {
  return `${distance.toFixed(1)} mi`;
};

