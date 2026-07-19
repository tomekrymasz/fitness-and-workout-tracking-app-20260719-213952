import { Search, Flame, ShieldAlert, Award } from 'lucide-react';

export default function ExercisesPage() {
  const library = [
    { name: 'Barbell Back Squat', category: 'Legs', difficulty: 'Intermediate', system: 'Posterior & Anterior Chains' },
    { name: 'Flat Bench Press', category: 'Chest', difficulty: 'Beginner', system: 'Horizontal Upper Push' },
    { name: 'Conventional Deadlift', category: 'Back', difficulty: 'Advanced', system: 'Posterior Chain Kinetic Transfer' },
    { name: 'Overhead Press', category: 'Shoulders', difficulty: 'Intermediate', system: 'Vertical Shoulder Alignment' },
    { name: 'Pull-Ups', category: 'Back', difficulty: 'Intermediate', system: 'Latissimus Dorsi Contraction' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Exercise Taxonomy</h1>
        <p className="text-neutral-400">Comprehensive reference protocols for muscular stress distribution.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3.5 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          className="w-full bg-card border border-border rounded-md pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary"
          placeholder="Query kinetic patterns..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {library.map((item, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                {item.category}
              </span>
              <span className="text-xs text-neutral-400">{item.difficulty}</span>
            </div>
            <div>
              <h3 className="font-bold text-lg text-white mb-1">{item.name}</h3>
              <p className="text-sm text-neutral-400">{item.system}</p>
            </div>
            <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-neutral-500">
              <span>Standard Progression Schema</span>
              <Flame className="h-4 w-4 text-primary" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
