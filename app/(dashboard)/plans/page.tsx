import { Briefcase, Clock, Calendar, CheckSquare } from 'lucide-react';

export default function TrainingPlans() {
  const schemas = [
    { title: 'Linear Progression Base', phase: 'Mesocycle 1', weeks: 12, objectives: 'Foundational Neuromuscular Recruitment' },
    { title: 'Hypertrophic Adaptation', phase: 'Mesocycle 2', weeks: 8, objectives: 'Myofibrillar & Sarcoplasmic Volume Expansion' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Training Schemas (Mesocycles)</h1>
        <p className="text-neutral-400">Structured physical protocols mapped over defined periods to trigger structural adaptation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {schemas.map((schema, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                  {schema.phase}
                </span>
                <span className="text-xs text-neutral-400 flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {schema.weeks} Weeks</span>
              </div>
              <h3 className="font-bold text-xl text-white">{schema.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{schema.objectives}</p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <button className="bg-primary hover:bg-primary/90 text-white text-xs font-bold py-2 px-4 rounded-md transition-colors">
                Apply Active Protocol
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
