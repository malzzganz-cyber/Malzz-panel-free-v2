'use client';

import { useState } from 'react';
import { useAuth } from '@/store/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, Server, CheckCircle, Copy, TerminalSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export default function CreatePanelPage() {
  const { userData, user } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const [formData, setFormData] = useState({
    username: userData?.username || '',
    email: userData?.email || '',
    ram: '1024',
    cpu: '100',
    disk: '1024',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      if (!user) throw new Error('Not authenticated');

      const token = await user.getIdToken();

      const response = await axios.post('/api/pterodactyl/create', formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setSuccessData(response.data.data);
        toast.success('Pterodactyl Application created!');
      } else {
        toast.error(response.data.error || 'Failed to create panel');
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || error.message || 'Something went wrong');
    } finally {
      setIsCreating(false);
    }
  };

  const copyCredentials = () => {
    if (!successData) return;
    const text = `Panel Login:\nURL: ${successData.domain}\nUsername: ${successData.username}\nPassword: ${successData.password}\n\nServer Specs:\nRAM: ${successData.ram}MB\nCPU: ${successData.cpu}%`;
    navigator.clipboard.writeText(text);
    toast.success('Credentials copied config clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <header className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold text-white">Deploy New Server Instance</h2>
          <p className="text-zinc-400 text-sm">Provision a new pterodactyl node in seconds.</p>
        </div>
      </header>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <section className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <svg className="w-32 h-32 text-cyan-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          
          <form onSubmit={handleCreate} className="space-y-6 relative z-10 w-full max-w-2xl">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-xs text-zinc-500 font-bold uppercase mb-2 block">Target Username</Label>
                <Input 
                  id="username" name="username" 
                  value={formData.username} onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-6 focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-zinc-600 text-white text-base" 
                  placeholder="malzz_user"
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs text-zinc-500 font-bold uppercase mb-2 block">Target Email</Label>
                <Input 
                  id="email" name="email" type="email"
                  value={formData.email} onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-6 focus:outline-none focus:border-cyan-400 transition-colors placeholder:text-zinc-600 text-white text-base" 
                  placeholder="admin@malzz.com"
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="ram" className="text-xs text-zinc-500 font-bold uppercase mb-2 block">RAM (MB)</Label>
                <Input 
                  id="ram" name="ram" type="number" min="512"
                  value={formData.ram} onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-6 focus:outline-none focus:border-cyan-400 transition-colors text-white text-base" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cpu" className="text-xs text-zinc-500 font-bold uppercase mb-2 block">CPU (%)</Label>
                <Input 
                  id="cpu" name="cpu" type="number" min="10"
                  value={formData.cpu} onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-6 focus:outline-none focus:border-cyan-400 transition-colors text-white text-base" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="disk" className="text-xs text-zinc-500 font-bold uppercase mb-2 block">Disk (MB)</Label>
                <Input 
                  id="disk" name="disk" type="number" min="512"
                  value={formData.disk} onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-6 focus:outline-none focus:border-cyan-400 transition-colors text-white text-base" 
                  required 
                />
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isCreating}
              className="w-full mt-4 py-6 h-auto bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black text-lg rounded-2xl shadow-lg shadow-cyan-500/20 hover:brightness-110 active:scale-[0.98] transition-all"
            >
              {isCreating ? (
                <><Loader2 className="w-6 h-6 mr-2 animate-spin" /> PROVISIONING...</>
              ) : (
                <>CREATE SERVER PANEL</>
              )}
            </Button>
          </form>
        </section>
      </motion.div>

      {/* Success Modal */}
      <Dialog open={!!successData} onOpenChange={(open) => !open && setSuccessData(null)}>
        <DialogContent className="sm:max-w-md bg-[#050505] border-white/10 text-white shadow-[0_0_100px_rgba(34,211,238,0.2)] rounded-3xl backdrop-blur-xl">
          <div className="absolute inset-0 bg-white/5 pointer-events-none rounded-3xl" />
          <div className="absolute w-40 h-40 bg-cyan-500/20 rounded-full blur-[60px] top-[-20%] left-[-20%] pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-center pt-8 pb-4 relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="w-20 h-20 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                <CheckCircle className="w-10 h-10 text-black" />
              </div>
            </motion.div>
            
            <DialogTitle className="text-2xl font-bold mb-2 text-white">Yeyy panelmu sudah berhasil dibuat 🎉</DialogTitle>
            <DialogDescription className="text-zinc-400 mb-6 font-medium">
              Your server is provisioning. Copy the credentials below to access.
            </DialogDescription>

            {successData && (
              <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-left space-y-3 font-mono text-sm mb-6 shadow-inner">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Domain</span>
                  <span className="text-cyan-400 font-semibold">{successData.domain}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Username</span>
                  <span className="text-white font-semibold">{successData.username}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-zinc-500">Password</span>
                  <span className="text-white font-semibold">{successData.password}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500">Specs</span>
                  <span className="text-purple-400 font-semibold">{successData.ram}MB RAM / {successData.cpu}% CPU</span>
                </div>
              </div>
            )}

            <Button onClick={copyCredentials} className="w-full h-12 bg-cyan-500 text-black hover:bg-cyan-400 font-bold rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all">
              <Copy className="w-4 h-4 mr-2" />
              Copy Credentials
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
