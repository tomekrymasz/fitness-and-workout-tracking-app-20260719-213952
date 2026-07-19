'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dumbbell } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate authentication pipeline
    setTimeout(() => {
      setLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-xl p-8 space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Dumbbell className="h-10 w-10 text-primary" />
          <h2 className="text-2xl font-bold text-white tracking-tight">Access Your Profile</h2>
          <p className="text-sm text-neutral-400">Enter your credentials to coordinate with your fitness plan.</p>
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive text-sm rounded-lg p-3">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-background border border-border rounded-md px-3.5 py-2 text-white focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-medium" htmlFor="password">Password</label>
              <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
            </div>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-border rounded-md px-3.5 py-2 text-white focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-md transition-colors disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="relative flex items-center justify-center my-6">
          <span className="absolute w-full border-t border-border" />
          <span className="relative bg-card px-3 text-xs text-neutral-400 uppercase">Or continue with</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => router.push('/dashboard')} className="flex items-center justify-center gap-2 bg-secondary border border-border hover:bg-accent text-sm py-2 rounded-md font-medium text-white transition-colors">
            Google
          </button>
          <button onClick={() => router.push('/dashboard')} className="flex items-center justify-center gap-2 bg-secondary border border-border hover:bg-accent text-sm py-2 rounded-md font-medium text-white transition-colors">
            GitHub
          </button>
        </div>

        <div className="text-center text-sm text-neutral-400">
          New user?{' '}
          <Link href="/signup" className="text-primary hover:underline font-medium">Create and launch an account</Link>
        </div>
      </div>
    </div>
  );
}
