/**
 * Formats a number as USD currency, e.g. 49.99 -> "$49.99". Displays "Free" for 0.
 */
export const formatCurrency = (amount) => {
  if (amount === 0 || amount === undefined || amount === null) return 'Free';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

/**
 * Formats total seconds into a human-readable duration, e.g. 5425 -> "1h 30m".
 */
export const formatDuration = (totalSeconds = 0) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours === 0 && minutes === 0) return '< 1m';
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
};

/**
 * Formats seconds into mm:ss or hh:mm:ss for video player timestamps.
 */
export const formatTimestamp = (totalSeconds = 0) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  const pad = (num) => String(num).padStart(2, '0');

  if (hours > 0) return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  return `${minutes}:${pad(seconds)}`;
};

/**
 * Formats an ISO date string into a readable date, e.g. "Jan 15, 2026".
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Formats a large number into a compact form, e.g. 12500 -> "12.5K".
 */
export const formatCompactNumber = (num = 0) => {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(num);
};
