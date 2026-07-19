'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Dumbbell, LayoutDashboard, Calendar, BarChart3, Apple, 
  Target, Trophy, Users, Award, Briefcase, Users2, 
  MessageSquare, ShieldCheck, CreditCard, User, LogOut, Flame
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();

  // Exclude auth and landing page
  const hideSidebar = pathname === '/' || pathname === '/login' || pathname === '/signup';
  if (hideSidebar) return null;

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/workouts', label: 'Workouts', icon: Dumbbell },
    { href: '/exercises', label: 'Exercise Library', icon: Flame },
    { href: '/progress', label: 'Progress Tracking', icon: BarChart3 },
    { href: '/nutrition', label: 'Nutrition', icon: Apple },
    { href: '/goals', label: 'My Goals', icon: Target },
    { href: '/challenges', label: 'Challenges', icon: Trophy },
    { href: '/social', label: 'Social Feed', icon: Users },
    { href: '/friends', label: 'Friends', icon: Award },
    { href: '/plans', label: 'Training Plans', icon: Briefcase },
    { href: '/coach/dashboard', label: 'Coach Hub', icon: Users2 },
    { href: '/messages', label: 'Messages', icon: MessageSquare },
    { href: '/billing', label: 'Billing & Sub', icon: CreditCard },
    { href: '/profile', label: 'My Profile', icon: User },
    { href: '/admin', label: 'System Admin', icon: ShieldCheck },
  ];

  return (
    <aside className="w-full md:w-64 bg-card border-r border-border p-5 flex flex-col justify-between gap-6 shrink-0">
      <div>
        <Link href="/dashboard" className="flex items-center gap-2 mb-8 px-2">
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-wider text-white">FITFLOW</span>
        </Link>
        <nav className="space-y-1.5 flex flex-col">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  active 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-accent hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-border pt-4">
        <Link
          href="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Exit Platform
        </Link>
      </div>
    </aside>
  );
}
