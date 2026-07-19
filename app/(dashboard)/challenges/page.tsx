import { Trophy, Users, Award, Calendar } from 'lucide-react';

export default function ChallengesPage() {
  const challenges = [
    { title: 'Global Volume Heavyweight', participants: 489, duration: 'July 1 - July 31', prize: 'Top Cohort Badge & Free Month Premium' },
    { title: 'Consistency Sprint (No Missed Days)', participants: 1250, duration: 'July 15 - August 15', prize: 'Consistent Habit Achievement Medal' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Gamified Biological Challenges</h1>
        <p className="text-neutral-400">Leveraging social cooperation to maximize collective training consistency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {challenges.map((challenge, idx) => (
          <div key={idx} className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Trophy className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                  <Users className="h-4 w-4" />
                  <span>{challenge.participants} enrolled</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-white">{challenge.title}</h3>
              <p className="text-sm text-neutral-400">Enroll alongside active users globally. Validate exercise routines to achieve objective score metrics.</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex justify-between text-xs text-neutral-500">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {challenge.duration}</span>
                <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {challenge.prize}</span>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-white text-sm font-semibold py-2 rounded-md transition-colors">
                Enlist in Challenge
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
