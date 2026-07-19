'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash, Save } from 'lucide-react';

interface LoggedSet {
  exerciseId: string;
  reps: number;
  weight: number;
}

export default function CreateWorkout() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [sets, setSets] = useState<LoggedSet[]>([
    { exerciseId: 'Flat Bench Press', reps: 10, weight: 80 }
  ]);

  const addSet = () => {
    setSets([...sets, { exerciseId: 'Flat Bench Press', reps: 10, weight: 80 }]);
  };

  const removeSet = (idx: number) => {
    setSets(sets.filter((_, i) => i !== idx));
  };

  const handleFieldChange = (idx: number, field: keyof LoggedSet, value: any) => {
    const updated = [...sets];
    updated[idx] = { ...updated[idx], [field]: value };
    setSets(updated);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/workouts');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Log Training Volume</h1>
        <p className="text-neutral-400">Document load variables to prevent biological adaptations from stalling.</p>
      </div>

      <form onSubmit={handleSave} className="bg-card border border-border rounded-xl p-6 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="title">Session Designation</label>
            <input
              id="title"
              type="text"
              required
              className="w-full bg-background border border-border rounded-md px-3.5 py-2 text-white"
              placeholder="e.g., Anterior Hypertrophy A"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="notes">Physiological Observations</label>
            <textarea
              id="notes"
              className="w-full bg-background border border-border rounded-md px-3.5 py-2 text-white"
              placeholder="Felt strong, optimized hydration strategy prior to sets."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h3 className="font-bold text-white text-base">Recorded Loads</h3>
            <button type="button" onClick={addSet} className="text-primary hover:text-primary/90 text-sm font-semibold flex items-center gap-1">
              <Plus className="h-4 w-4" /> Add Movement Set
            </button>
          </div>

          {sets.map((set, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-3 items-end bg-secondary/20 p-3 rounded-lg border border-border">
              <div className="col-span-6 md:col-span-5">
                <label className="block text-xs text-neutral-400 mb-1">Exercise Metric</label>
                <select
                  value={set.exerciseId}
                  onChange={(e) => handleFieldChange(idx, 'exerciseId', e.target.value)}
                  className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm text-white"
                >
                  <option>Flat Bench Press</option>
                  <option>Barbell Back Squat</option>
                  <option>Conventional Deadlift</option>
                  <option>Overhead Press</option>
                  <option>Pull-Ups</option>
                </select>
              </div>
              <div className="col-span-3 md:col-span-3">
                <label className="block text-xs text-neutral-400 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  value={set.weight}
                  onChange={(e) => handleFieldChange(idx, 'weight', parseFloat(e.target.value))}
                  className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm text-white"
                />
              </div>
              <div className="col-span-2 md:col-span-3">
                <label className="block text-xs text-neutral-400 mb-1">Reps</label>
                <input
                  type="number"
                  value={set.reps}
                  onChange={(e) => handleFieldChange(idx, 'reps', parseInt(e.target.value))}
                  className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm text-white"
                />
              </div>
              <div className="col-span-1 flex justify-center mb-1">
                <button type="button" onClick={() => removeSet(idx)} className="text-destructive hover:bg-destructive/10 p-1.5 rounded-md">
                  <Trash className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <button type="button" onClick={() => router.push('/workouts')} className="border border-border text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-accent">
            Cancel
          </button>
          <button type="submit" className="bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-1.5">
            <Save className="h-4 w-4" /> Commit Workout
          </button>
        </div>
      </form>
    </div>
  );
}
