import { Users, UserPlus, Search, User, Dumbbell, Award } from 'lucide-react';

export default function ClientManagement() {
  const clients = [
    { name: 'Jane Doe', lastActive: '2 hours ago', activeGoal: 'Hypertrophic Overload', targetVolume: '15,000 kg/wk' },
    { name: 'Arthur Pendragon', lastActive: '1 day ago', activeGoal: 'Deadlift Progression', targetVolume: '20,000 kg/wk' },
    { name: 'Gwenivere Ward', lastActive: '3 days ago', activeGoal: 'VO2 Max Threshold Increase', targetVolume: '0 kg/wk' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Cohort Roster</h1>
          <p className="text-neutral-400">Supervise, prescribe volume schemas, and manage billing profiles.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm">
          <UserPlus className="h-4 w-4" /> Add Athlete
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3.5 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          className="w-full bg-card border border-border rounded-md pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary"
          placeholder="Query individual bio-markers or profiles..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2.5 rounded-full">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white">{client.name}</h3>
                <p className="text-xs text-neutral-400">Last communication: {client.lastActive}</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-border pt-4 text-xs text-neutral-400">
              <div className="flex justify-between">
                <span>Assigned Goal:</span>
                <span className="font-semibold text-white">{client.activeGoal}</span>
              </div>
              <div className="flex justify-between">
                <span>Target Weekly Volume:</span>
                <span className="font-semibold text-white">{client.targetVolume}</span>
              </div>
            </div>

            <button className="w-full bg-secondary border border-border hover:bg-accent text-white text-xs font-semibold py-2 rounded-md transition-colors">
              Inject Training Schema
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
