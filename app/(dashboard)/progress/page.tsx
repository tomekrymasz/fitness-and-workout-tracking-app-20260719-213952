import { BarChart3, TrendingUp, Calendar, Trophy } from 'lucide-react';

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Biological Progress Dynamics</h1>
        <p className="text-neutral-400">Validating continuous improvement hypotheses through historical aggregates.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-lg text-white">1RM Estimates (Calculated)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-border/50 pb-2">
              <span className="text-neutral-400">Back Squat</span>
              <span className="font-bold text-white">160 kg</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-border/50 pb-2">
              <span className="text-neutral-400">Bench Press</span>
              <span className="font-bold text-white">125 kg</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-border/50 pb-2">
              <span className="text-neutral-400">Deadlift</span>
              <span className="font-bold text-white">210 kg</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 lg:col-span-2 space-y-4">
          <h3 className="font-bold text-lg text-white">Active Performance Curve</h3>
          <div className="h-40 flex items-end justify-between gap-2 pt-6">
            <div className="w-full bg-secondary rounded-t-md h-[40%] relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">W1</span>
            </div>
            <div className="w-full bg-secondary rounded-t-md h-[55%] relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">W2</span>
            </div>
            <div className="w-full bg-secondary rounded-t-md h-[68%] relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">W3</span>
            </div>
            <div className="w-full bg-primary rounded-t-md h-[85%] relative group">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">W4 (Peak)</span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-neutral-500 pt-2 border-t border-border">
            <span>July Week 1</span>
            <span>July Week 2</span>
            <span>July Week 3</span>
            <span>July Week 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}
