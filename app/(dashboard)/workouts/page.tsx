import Link from 'next/link';
import { Plus, Dumbbell, Calendar, Weight } from 'lucide-react';

export default function WorkoutsPage() {
  const workoutHistory = [
    { id: '1', title: 'Anterior Chest & Deltoids', date: 'July 18, 2026', volume: '12,500 kg', sets: 18 },
    { id: '2', title: 'Posterior Pull Engine', date: 'July 16, 2026', volume: '15,200 kg', sets: 20 },
    { id: '3', title: 'Quadriceps & Gastrocnemius Focus', date: 'July 14, 2026', volume: '18,900 kg', sets: 15 },
    { id: '4', title: 'Arm Hypertrophy & Core Integrity', date: 'July 12, 2026', volume: '8,400 kg', sets: 22 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Workouts History</h1>
          <p className="text-neutral-400">Continuous logs of calculated mechanical stressors.</p>
        </div>
        <Link href="/workouts/create" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm">
          <Plus className="h-4 w-4" /> Log Session
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workoutHistory.map((workout) => (
          <div key={workout.id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-white">{workout.title}</h3>
              <Calendar className="h-4 w-4 text-neutral-400" />
            </div>
            <p className="text-xs text-neutral-400 mb-6">{workout.date}</p>
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <Weight className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-neutral-400">Total Volume</p>
                  <p className="text-sm font-semibold text-white">{workout.volume}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-neutral-400">Completed Sets</p>
                  <p className="text-sm font-semibold text-white">{workout.sets} sets</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
