import { Dumbbell, Target, Flame, Apple, ChevronRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  const currentMetrics = [
    { label: 'Weekly Volume', val: '45,200 kg', pct: '+12%', desc: 'versus preceding session' },
    { label: 'Macro Compliance', val: '93%', pct: '+4%', desc: 'consistent protein synthesis' },
    { label: 'Active Challenges', val: '3 Live', pct: 'Top 5%', desc: 'global cohort ranking' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Biological Optimization Center</h1>
          <p className="text-neutral-400">Aggregating physiological assets and progressive loads for maximum utility.</p>
        </div>
        <Link href="/workouts/create" className="bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm self-start">
          Record Session Volume
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentMetrics.map((m, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-2">
            <p className="text-sm text-neutral-400 font-medium">{m.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{m.val}</span>
              <span className="text-emerald-500 text-xs font-semibold">{m.pct}</span>
            </div>
            <p className="text-xs text-neutral-500">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Workouts Card */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-primary" />
              Volume Log History
            </h3>
            <Link href="/workouts" className="text-xs text-primary hover:underline flex items-center">
              View All <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div>
                <p className="font-semibold text-white text-sm">Hypertrophy Posterior Pull</p>
                <p className="text-xs text-neutral-400">Deadlift, Pullups, Lat pulldown</p>
              </div>
              <span className="text-xs text-primary font-mono font-medium">10,250 kg</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div>
                <p className="font-semibold text-white text-sm">Anterior Push & Triceps</p>
                <p className="text-xs text-neutral-400">Bench press, OHP, Dips</p>
              </div>
              <span className="text-xs text-primary font-mono font-medium">8,400 kg</span>
            </div>
          </div>
        </div>

        {/* Metabolic Tracker Summary */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Apple className="h-5 w-5 text-primary" />
              Macro Intake Profile
            </h3>
            <Link href="/nutrition" className="text-xs text-primary hover:underline flex items-center">
              View All <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Proteins (Synthesizer)</span>
                <span className="text-primary">185g / 200g</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Carbohydrates (Energy)</span>
                <span className="text-amber-500">250g / 300g</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: '83%' }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Lipids (Hormonal Balance)</span>
                <span className="text-emerald-500">70g / 80g</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '87%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
