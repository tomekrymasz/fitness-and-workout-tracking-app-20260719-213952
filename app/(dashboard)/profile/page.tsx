import { User, Dumbbell, ShieldCheck, Mail, Calendar } from 'lucide-react';

export default function UserProfile() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile Workspace</h1>
        <p className="text-neutral-400">Manage identity assets and private training preferences.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 p-4 rounded-full">
            <User className="h-10 w-10 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-white text-xl">Jane Doe</h3>
            <p className="text-sm text-neutral-400">User Role: Performance Athlete</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-border pt-6">
          <div className="space-y-1">
            <label className="text-xs text-neutral-400">Primary Contact Email</label>
            <p className="text-sm font-semibold text-white">client@fitflow.com</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-neutral-400">Enlistment Date</label>
            <p className="text-sm font-semibold text-white">June 14, 2026</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-neutral-400">Assigned Coach</label>
            <p className="text-sm font-semibold text-primary">Coach Marcus</p>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-neutral-400">Privacy Status</label>
            <p className="text-sm font-semibold text-emerald-500">Fully Protected</p>
          </div>
        </div>
      </div>
    </div>
  );
}
