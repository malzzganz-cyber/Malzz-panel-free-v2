'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Server, MessageCircle, Crown, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user) {
        router.push('/dashboard');
      }
    });
    return () => unsub();
  }, [router]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Login successful!');
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Failed to login');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-zinc-100 p-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[20%] w-80 h-80 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-cyan-400 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(34,211,238,0.5)]">
            <Server className="w-8 h-8 text-[#050505]" />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">Welcome Back</h1>
          <p className="text-zinc-400 text-center text-sm px-4">
            Untuk mendapatkan akses login silahkan membeli akses ke admin Telegram: 
            <a href="https://t.me/malzznih" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 ml-1">
              t.me/malzznih
            </a>
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            className="w-full h-12 rounded-2xl bg-cyan-500 text-black shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 hover:bg-cyan-400 transition-transform font-bold"
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
            Sign in with Google
          </Button>

          <div className="flex items-center gap-4 py-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-zinc-600 uppercase tracking-widest font-bold">Or</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <a href="https://t.me/malzznih" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full h-12 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Admin
              </Button>
            </a>
            <a href="https://t.me/malzznih" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full h-12 rounded-2xl border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-100 hover:text-white transition-colors shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                <Crown className="w-4 h-4 mr-2 text-cyan-400" />
                Buy Premium
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
