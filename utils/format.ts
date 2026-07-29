export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTxHash(hash: string): string {
  if (!hash) return '';
  return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
}

export function formatTime(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}m`;
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatAmount(amount: number, decimals = 2): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function getTxStatusColor(
  status: 'Pending' | 'Processing' | 'Completed' | 'Failed'
): string {
  switch (status) {
    case 'Completed':
      return 'text-emerald-400';
    case 'Processing':
      return 'text-blue-400';
    case 'Pending':
      return 'text-amber-400';
    case 'Failed':
      return 'text-red-400';
    default:
      return 'text-gray-400';
  }
}

export function getTxStatusBgColor(
  status: 'Pending' | 'Processing' | 'Completed' | 'Failed'
): string {
  switch (status) {
    case 'Completed':
      return 'bg-emerald-500/10';
    case 'Processing':
      return 'bg-blue-500/10';
    case 'Pending':
      return 'bg-amber-500/10';
    case 'Failed':
      return 'bg-red-500/10';
    default:
      return 'bg-gray-500/10';
  }
}
