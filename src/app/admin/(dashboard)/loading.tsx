import { Loader2 } from 'lucide-react';

export default function AdminDashboardLoading() {
  return (
    <div className="flex items-center justify-center py-24 text-neutral-500">
      <div className="flex items-center gap-3 bg-white border border-neutral-200 rounded px-5 py-3 shadow-sm">
        <Loader2 className="w-5 h-5 animate-spin text-brand" />
        <span className="text-sm font-medium">Loading...</span>
      </div>
    </div>
  );
}
