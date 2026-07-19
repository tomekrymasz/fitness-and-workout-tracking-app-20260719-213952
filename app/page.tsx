import Link from 'next/link';
import { Dumbbell, Shield, Zap, TrendingUp, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-6 lg:px-12 h-16 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-wider text-white">FITFLOW</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Sign In</Link>
          <Link href="/signup" className="bg-primary text-white text-sm px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">Get Started</Link>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto py-20">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
          Optimizing Human Capability through Science & Community
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mb-10 leading-relaxed">
          FitFlow is the comprehensive tracking suite designed to eliminate performance friction. Seamlessly sync physical exercises, track metabolic intakes, and integrate with coaching ecosystems to unlock biological progress.
        </p>
        <div className="flex gap-4 flex-wrap justify-center mb-16">
          <Link href="/signup" className="bg-primary text-white font-medium px-8 py-3 rounded-md text-lg hover:bg-primary/90 transition-colors">
            Access System
          </Link>
          <Link href="/login" className="bg-secondary text-white font-medium px-8 py-3 rounded-md text-lg border border-border hover:bg-accent transition-colors">
            Login
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full border-t border-border pt-16">
          <div className="space-y-3">
            <Zap className="h-8 w-8 text-primary" />
            <h3 className="text-xl font-bold">Biometric Precision</h3>
            <p className="text-neutral-400">Record precision training volumes, nutritional balances, and biological markers to keep your performance curves optimized.</p>
          </div>
          <div className="space-y-3">
            <Users className="h-8 w-8 text-primary" />
            <h3 className="text-xl font-bold">Integrated Coaching Ecosystem</h3>
            <p className="text-neutral-400">Allow certified wellness advisors to construct training schemas directly in your feed, improving athletic outcomes.</p>
          </div>
          <div className="space-y-3">
            <Shield className="h-8 w-8 text-primary" />
            <h3 className="text-xl font-bold">Advanced Privacy controls</h3>
            <p className="text-neutral-400">Strict end-to-end data controls secure user privacy while providing robust pipelines for shared athletic goals.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
