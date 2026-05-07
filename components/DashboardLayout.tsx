'use client';

import { useAuth } from '@/store/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { 
  LayoutDashboard, 
  Server, 
  PlusSquare, 
  Users, 
  Settings, 
  LogOut, 
  ShieldAlert,
  Loader2,
  Crown
} from 'lucide-react';
import clsx from 'clsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, userData, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Panels', href: '/dashboard/panels', icon: Server },
    { name: 'Create Panel', href: '/dashboard/create', icon: PlusSquare },
  ];

  if (userData.role === 'ADMIN' || userData.role === 'RESELLER') {
    navItems.push({ name: 'Admin Hub', href: '/admin', icon: ShieldAlert });
    navItems.push({ name: 'Users', href: '/admin/users', icon: Users });
  }

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className="w-64 border-r border-white/10 bg-[#050505] hidden md:flex flex-col relative z-20"
      >
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Server className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Malzz Hosting</span>
          </Link>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard' && item.href !== '/admin');
            return (
              <Link key={item.name} href={item.href}>
                <div className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-white/10 text-white" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                )}>
                  <item.icon className={clsx("w-5 h-5", isActive ? "text-blue-400" : "text-gray-400")} />
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5 mb-4">
            <Avatar className="w-10 h-10 border border-white/10">
              <AvatarImage src={user.photoURL || undefined} />
              <AvatarFallback className="bg-blue-600 text-white">{userData.username?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{userData.username}</p>
              <div className="flex items-center gap-1 mt-0.5">
                {userData.role === 'PREMIUM' && <Crown className="w-3 h-3 text-yellow-400 animate-pulse" />}
                <p className={clsx("text-xs font-semibold tracking-wider", {
                  "text-gray-400": userData.role === 'FREE',
                  "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]": userData.role === 'PREMIUM',
                  "text-purple-400": userData.role === 'RESELLER',
                  "text-red-400": userData.role === 'ADMIN',
                })}>
                  {userData.role}
                </p>
              </div>
            </div>
          </div>
          
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5 h-11 rounded-xl" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />
        <div className="p-6 md:p-10 max-w-7xl mx-auto relative z-10 w-full min-h-full">
            {children}
        </div>
      </main>
    </div>
  );
}
