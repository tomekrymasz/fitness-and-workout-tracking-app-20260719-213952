import { Target, Flag, Calendar, Plus } from 'lucide-react';

export default function GoalsPage() {
  const currentGoals = [
    { title: 'Increase Squat Volume', current: '150 kg x 5', target: '160 kg x 5', progress: 85, deadline: 'August 15, 2026' },
    { title: 'Body Fat Percentage Shift', current: '14.5%', target: '12%', progress: 60, deadline: 'September 1, 2026' },
    { title: 'Consistent Hydration Frequency', current: '2.8L/day', target: '4.0L/day', progress: 70, deadline: 'July 31, 2026' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Performance Horizons</h1>
          <p className="text-neutral-400">Quantifiable biological markers representing target health utility states.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm">
          <Plus className="h-4 w-4" /> Formulate Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {currentGoals.map((goal, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Target className="h-5 w-5" />
                <h3 className="font-bold text-white">{goal.title}</h3>
              </div>
              <div className="flex justify-between text-xs text-neutral-400 pt-2">
                <span>Start: {goal.current}</span>
                <span className="font-semibold text-white">Target: {goal.target}</span>
              </div>
              <div className="space-y-1 pt-2">
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${goal.progress}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>Progress Schema</span>
                  <span>{goal.progress}%</span>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {goal.deadline}
              </span>
              <span className="text-primary hover:underline cursor-pointer">Update</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
