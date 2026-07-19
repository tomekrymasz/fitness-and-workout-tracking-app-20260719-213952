import { Apple, Flame, Plus, ChevronRight } from 'lucide-react';

export default function NutritionPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Metabolic Nutrition Logging</h1>
          <p className="text-neutral-400">Aligning fuel sources with biological recovery windows.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium px-4 py-2.5 rounded-md transition-colors text-sm">
          <Plus className="h-4 w-4" /> Log Meal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-xl p-5 text-center space-y-1">
          <p className="text-xs text-neutral-400 uppercase font-bold tracking-wide">Target Caloric intake</p>
          <p className="text-2xl font-black text-white">2,800 kcal</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center space-y-1">
          <p className="text-xs text-neutral-400 uppercase font-bold tracking-wide">Synthesized Proteins</p>
          <p className="text-2xl font-black text-white">185g / 200g</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center space-y-1">
          <p className="text-xs text-neutral-400 uppercase font-bold tracking-wide">Total Glycogen/Carbs</p>
          <p className="text-2xl font-black text-white">250g / 300g</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 text-center space-y-1">
          <p className="text-xs text-neutral-400 uppercase font-bold tracking-wide">Lipids/Fats Balance</p>
          <p className="text-2xl font-black text-white">70g / 80g</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h3 className="font-bold text-lg text-white">Today's Caloric Sources</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-secondary/30 p-3.5 rounded-lg border border-border">
            <div>
              <p className="font-semibold text-white">Breakfast Omelette & Avocado Toast</p>
              <p className="text-xs text-neutral-400">Proteins: 38g, Fats: 22g, Carbs: 45g</p>
            </div>
            <span className="font-mono text-sm font-bold text-primary">620 kcal</span>
          </div>
          <div className="flex justify-between items-center bg-secondary/30 p-3.5 rounded-lg border border-border">
            <div>
              <p className="font-semibold text-white">Grilled Chicken & Quinoa Energy Bowl</p>
              <p className="text-xs text-neutral-400">Proteins: 62g, Fats: 12g, Carbs: 75g</p>
            </div>
            <span className="font-mono text-sm font-bold text-primary">850 kcal</span>
          </div>
        </div>
      </div>
    </div>
  );
}
