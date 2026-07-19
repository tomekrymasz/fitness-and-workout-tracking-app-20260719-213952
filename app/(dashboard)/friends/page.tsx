import { User, UserPlus, ShieldAlert, Award } from 'lucide-react';

export default function FriendsPage() {
  const cohort = [
    { name: 'Marcus Sterling', rank: 'Peak Athlete', compliance: '98%', status: 'Active' },
    { name: 'Sarah Connor', rank: 'Volume Leader', compliance: '94%', status: 'Active' },
    { name: 'David Goggins', rank: 'Endurance Legend', compliance: '100%', status: 'Active' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Cohort Cooperators</h1>
          <p className="text-neutral-400">Connect with fellow athletes to coordinate group targets and utility optimization.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm">
          <UserPlus className="h-4 w-4" /> Find Cohort
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cohort.map((member, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-3 rounded-full">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white">{member.name}</h3>
                <p className="text-xs text-neutral-400">{member.rank}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 text-xs text-neutral-500">
              <div>
                <p>Compliance</p>
                <p className="font-semibold text-white text-sm">{member.compliance}</p>
              </div>
              <div>
                <p>Status</p>
                <p className="font-semibold text-emerald-500 text-sm">{member.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
