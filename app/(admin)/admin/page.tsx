import { ShieldCheck, BarChart3, Users, DollarSign, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const reports = [
    { title: 'Total Registered Cohort', value: '14,250', change: '+12% MoM' },
    { label: 'Active Premium Yield', value: '$84,200', change: '+8% MoM' },
    { title: 'Completed Reps Handled', value: '1,245,000', change: 'N/A' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          System Administration Hub
        </h1>
        <p className="text-neutral-400">Managing global system utility, aggregate yields, and performance integrity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 space-y-2">
          <p className="text-sm text-neutral-400 font-semibold uppercase tracking-wide">Total Users Registered</p>
          <div className="flex justify-between items-center">
            <p className="text-3xl font-black text-white">12,850</p>
            <span className="text-xs text-emerald-500 font-semibold">+8.2%</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 space-y-2">
          <p className="text-sm text-neutral-400 font-semibold uppercase tracking-wide">Annualized Run Rate</p>
          <div className="flex justify-between items-center">
            <p className="text-3xl font-black text-white">$142,500</p>
            <span className="text-xs text-emerald-500 font-semibold">+14.5%</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 space-y-2">
          <p className="text-sm text-neutral-400 font-semibold uppercase tracking-wide">Infrastructure Health</p>
          <div className="flex justify-between items-center">
            <p className="text-3xl font-black text-emerald-500">100.00%</p>
            <span className="text-xs text-neutral-400">Optimal status</span>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h3 className="font-bold text-lg text-white">Database Performance Integrity</h3>
        <p className="text-sm text-neutral-400">All metrics pipeline components are currently operational. No transaction queuing delays recorded.</p>
      </div>
    </div>
  );
}
