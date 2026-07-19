import { Users, FileText, ChevronRight, MessageSquare, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function CoachDashboard() {
  const statistics = [
    { label: 'Managed Cohort Size', value: '18 Athletes' },
    { label: 'Weekly Volume Assessed', value: '184,500 kg' },
    { label: 'Compliance Index', value: '94.2%' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Coach Performance Suite</h1>
        <p className="text-neutral-400">Monitoring athletic outputs and refining bio-mechanical programming.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statistics.map((stat, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-2">
            <p className="text-sm text-neutral-400">{stat.label}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Active Athlete Workspace
          </h3>
          <Link href="/coach/clients" className="text-xs text-primary hover:underline flex items-center">
            Manage Cohort <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border">
            <div>
              <p className="font-semibold text-white">Jane Doe</p>
              <p className="text-xs text-neutral-400">Next workout review: Anterior Push (due tomorrow)</p>
            </div>
            <span className="text-xs font-semibold text-emerald-500">96% Compliant</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border">
            <div>
              <p className="font-semibold text-white">Arthur Pendragon</p>
              <p className="text-xs text-neutral-400">Form validation pending (Deadlift feedback request)</p>
            </div>
            <span className="text-xs font-semibold text-amber-500">88% Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
