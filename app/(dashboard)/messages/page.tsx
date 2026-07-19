import { User, Send, Flame } from 'lucide-react';

export default function MessagesPage() {
  const contacts = [
    { name: 'Coach Marcus', lastMsg: 'Ensure protein synthesis target remains elevated today.', active: true },
    { name: 'Jane Doe (Cooperator)', lastMsg: 'Are we coordinating the posterior pull session tomorrow?', active: false },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[80vh] border border-border bg-card rounded-xl overflow-hidden">
      <div className="md:col-span-4 border-r border-border p-4 space-y-4">
        <h3 className="font-bold text-white">Communications Hub</h3>
        <div className="space-y-2">
          {contacts.map((c, idx) => (
            <div key={idx} className={`p-3 rounded-lg cursor-pointer transition-colors ${c.active ? 'bg-primary/10 border border-primary/20' : 'hover:bg-secondary'}`}>
              <p className="text-sm font-semibold text-white">{c.name}</p>
              <p className="text-xs text-neutral-400 truncate">{c.lastMsg}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-8 flex flex-col justify-between h-full bg-secondary/10">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <span className="font-bold text-white text-sm">Active Dialogue: Coach Marcus</span>
          <span className="text-xs text-emerald-500 font-mono">Channel secure</span>
        </div>

        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          <div className="flex flex-col items-start max-w-[80%]">
            <span className="text-[10px] text-neutral-500 mb-1">Coach Marcus</span>
            <div className="bg-secondary p-3 rounded-lg text-sm text-neutral-200">
              Jane, absolute output looks excellent from the last workout block. Ensure recovery cycles are maintained.
            </div>
          </div>
          <div className="flex flex-col items-end max-w-[80%] ml-auto">
            <span className="text-[10px] text-neutral-500 mb-1">Jane Doe (You)</span>
            <div className="bg-primary p-3 rounded-lg text-sm text-white">
              Understood. Completed nutrition metrics align fully. Next block loaded.
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border flex gap-3">
          <input
            type="text"
            className="flex-1 bg-background border border-border rounded-md px-3 py-2 text-sm text-white focus:outline-none"
            placeholder="Type encrypted message..."
          />
          <button className="bg-primary text-white p-2.5 rounded-md hover:bg-primary/90 transition-colors">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
