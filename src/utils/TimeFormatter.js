export function formatDuration(seconds) {
  const units = [
    {label: 'year', seconds: 31536000},
    {label: 'month', seconds: 2592000},
    {label: 'day', seconds: 86400},
    {label: 'hour', seconds: 3600},
    {label: 'minute', seconds: 60},
    {label: 'second', seconds: 1},
  ];

  for (const unit of units) {
    const value = Math.floor(seconds / unit.seconds);
    if (value >= 1) {
      return `${value} ${unit.label}${value > 1 ? 's' : ''}`;
    }
  }

  return '0 seconds';
}

export function getDayLabel(creationTime) {
  if (!creationTime) return '';

  const createdAt = new Date(creationTime);
  const now = new Date();

  // Normalize both dates to midnight
  const createdAtMidnight = new Date(
    createdAt.getFullYear(),
    createdAt.getMonth(),
    createdAt.getDate(),
  );
  const nowMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  const diffInDays = Math.round(
    (nowMidnight - createdAtMidnight) / (1000 * 60 * 60 * 24),
  );

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';

  // Fallback: return formatted date
  return createdAt.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getTimeInTwelveHourFormat(creationTime) {
  if (!creationTime) return '';

  const date = new Date(creationTime);

  const hours = date.getHours();
  const minutes = date.getMinutes();

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12; // converts 0 → 12

  const paddedMinutes = minutes.toString().padStart(2, '0');

  return `${hour12}:${paddedMinutes} ${ampm}`;
}
