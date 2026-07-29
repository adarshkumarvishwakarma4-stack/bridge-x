'use client';

import { BridgeStatus } from '@/types';
import { getTxStatusColor, getTxStatusBgColor } from '@/utils/format';
import { CheckCircle, Clock, AlertCircle, Loader } from 'lucide-react';

interface StatusBadgeProps {
  status: BridgeStatus;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const textColor = getTxStatusColor(status);
  const bgColor = getTxStatusBgColor(status);

  const iconSize = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSize = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const getIcon = () => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className={iconSize[size]} />;
      case 'Processing':
        return <Loader className={`${iconSize[size]} animate-spin`} />;
      case 'Pending':
        return <Clock className={iconSize[size]} />;
      case 'Failed':
        return <AlertCircle className={iconSize[size]} />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ${bgColor} ${textColor} font-medium ${textSize[size]}`}
    >
      {getIcon()}
      <span>{status}</span>
    </div>
  );
}
