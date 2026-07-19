import { CreditCard, Award, CheckCircle2, Shield } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Billing & Subscription Management</h1>
        <p className="text-neutral-400">Maximize platform utility by unlocking high-tier training features.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Tier Free */}
        <div className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <h3 className="font-bold text-white text-lg">Standard Tier</h3>
            <p className="text-3xl font-black text-white">$0 <span className="text-xs font-normal text-neutral-500">/ month</span></p>
            <p className="text-xs text-neutral-400">Basic workout metrics tracking.</p>
          </div>
          <button className="w-full border border-border text-white text-xs font-bold py-2 rounded-md hover:bg-accent" disabled>
            Currently Assigned
          </button>
        </div>

        {/* Tier Premium */}
        <div className="bg-card border-2 border-primary rounded-xl p-6 flex flex-col justify-between space-y-6 relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Most Optimal
          </span>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-lg">Premium Performance</h3>
            <p className="text-3xl font-black text-white">$19 <span className="text-xs font-normal text-neutral-500">/ month</span></p>
            <p className="text-xs text-neutral-400">Allows coaching integration, nutrition synthesis, and automated metric graphing.</p>
          </div>
          <button className="w-full bg-primary hover:bg-primary/90 text-white text-xs font-bold py-2 rounded-md transition-colors">
            Upgrade Tier
          </button>
        </div>

        {/* Tier Coach */}
        <div className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <h3 className="font-bold text-white text-lg">Certified Coach Suite</h3>
            <p className="text-3xl font-black text-white">$49 <span className="text-xs font-normal text-neutral-500">/ month</span></p>
            <p className="text-xs text-neutral-400">Manages up to 50 active athletes, includes custom program injection models.</p>
          </div>
          <button className="w-full bg-secondary border border-border hover:bg-accent text-white text-xs font-bold py-2 rounded-md transition-colors">
            Initiate Trial
          </button>
        </div>
      </div>
    </div>
  );
}
