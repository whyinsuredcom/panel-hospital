import {
  Building2,
  CheckCircle2,
  FileCheck2,
  FileSpreadsheet,
  FileWarning,
  Gavel,
  MessageSquareWarning,
  RefreshCw,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

export function ServiceIcon({
  name,
  className = 'h-6 w-6',
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'FileWarning':
      return <FileWarning className={className} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'MessageSquareWarning':
      return <MessageSquareWarning className={className} aria-hidden="true" />;
    case 'Gavel':
      return <Gavel className={className} aria-hidden="true" />;
  }
}

export function JourneyStepIcon({
  name,
  className = 'h-6 w-6',
}: {
  name: 'Building2' | 'FileCheck2' | 'RefreshCw' | 'CheckCircle2';
  className?: string;
}) {
  switch (name) {
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'FileCheck2':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'RefreshCw':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} aria-hidden="true" />;
  }
}
