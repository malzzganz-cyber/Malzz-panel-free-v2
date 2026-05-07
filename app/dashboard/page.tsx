'use client';

import { useAuth } from '@/store/useAuth';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Activity, HardDrive, Cpu, TerminalSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function DashboardHome() {
  const { userData } = useAuth();
  const [panelsCount, setPanelsCount] = useState(0);

  useEffect(() => {
    if (userData) {
      const fetchPanels = async () => {
        const q = query(collection(db, 'panels'), where('userId', '==', userData.uid));
        const snap = await getDocs(q);
        setPanelsCount(snap.size);
      };
      // For now set to panelsCreated from userData
      setPanelsCount(userData.panelsCreated || 0);
      fetchPanels();
    }
  }, [userData]);

  if (!userData) return null;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Welcome back, {userData.username}! 👋</h2>
          <p className="text-zinc-400 text-sm">Monitor and manage your Pterodactyl nodes in real-time.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard/create">
            <Button className="px-6 h-10 bg-cyan-500 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform hover:bg-cyan-400">
              Deploy New
            </Button>
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5">
            <p className="text-zinc-500 text-xs font-bold uppercase mb-1 flex items-center justify-between">
              Total Panels <Server className="w-4 h-4 text-cyan-400" />
            </p>
            <h3 className="text-3xl font-bold text-white mt-1">
              {panelsCount} 
              {userData.panelsLimit !== 'unlimited' && <span className="text-sm font-normal text-zinc-500 ml-1">/ {userData.panelsLimit}</span>}
            </h3>
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5">
            <p className="text-zinc-500 text-xs font-bold uppercase mb-1 flex items-center justify-between">
              RAM Allocated <Activity className="w-4 h-4 text-purple-400" />
            </p>
            <h3 className="text-3xl font-bold text-white mt-1">
              {userData.ramLimit === 'unlimited' ? 'Unlimited' : `${(userData.ramLimit / 1024).toFixed(1)} GB`}
            </h3>
            {userData.ramLimit !== 'unlimited' && (
              <div className="w-full h-1 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                <div className="bg-purple-500 h-full w-[40%] shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5">
            <p className="text-zinc-500 text-xs font-bold uppercase mb-1 flex items-center justify-between">
              CPU Limit <Cpu className="w-4 h-4 text-cyan-400" />
            </p>
            <h3 className="text-3xl font-bold text-white mt-1">
              {userData.cpuLimit === 'unlimited' ? 'Unlimited' : `${userData.cpuLimit}%`}
            </h3>
            {userData.cpuLimit !== 'unlimited' && (
              <div className="w-full h-1 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                 <div className="bg-cyan-400 h-full w-[30%] shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 text-center flex flex-col justify-center items-center h-full min-h-[140px]">
            <p className="text-zinc-500 text-xs font-bold uppercase mb-2">System Health</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
              <span className="font-mono font-bold text-white">ONLINE</span>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
