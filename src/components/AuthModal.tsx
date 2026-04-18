import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LogIn, Key, Mail, User } from 'lucide-react';
import { useAuth } from '../AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export default function AuthModal({ isOpen, onClose, onOpenPrivacy }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formatError = (message: string) => {
    if (message.includes('auth/invalid-credential') || message.includes('auth/user-not-found') || message.includes('auth/wrong-password')) {
      return 'ACCESS DENIED: INVALID CREDENTIALS. CHECK EMAIL/PASSWORD OR REGISTER NEW ID.';
    }
    if (message.includes('auth/email-already-in-use')) {
      return 'REJECTED: EMAIL ALREADY REGISTERED. USE IDENTITY CHECK.';
    }
    if (message.includes('auth/weak-password')) {
      return 'REJECTED: KEY STRING TOO SHORT. MIN 6 CHARACTERS REQUIRED.';
    }
    if (message.includes('auth/operation-not-allowed') || message.includes('configuration-not-found')) {
      return 'CRITICAL: EMAIL AUTH NOT ENABLED IN FIREBASE CONSOLE. PLEASE ENABLE IT IN AUTH > SIGN-IN METHOD.';
    }
    if (message.includes('auth/too-many-requests')) {
      return 'SECURITY PROTOCOL ACCESS BLOCKED: TOO MANY ATTEMPTS. COOL DOWN INITIATED.';
    }
    if (message.includes('auth/network-request-failed')) {
      const currentDomain = window.location.hostname;
      return `NETWORK ERROR: AUTHENTICATION GATEWAY UNREACHABLE. [ACTION REQUIRED]: ADD "${currentDomain}" TO YOUR FIREBASE AUTHORIZED DOMAINS (AUTH > SETTINGS). ALSO ENSURE AD-BLOCKERS ARE DISABLED.`;
    }
    return message.split('(')[0].replace('Firebase:', '').trim().toUpperCase() || 'UNIDENTIFIED AUTHENTICATION ERROR.';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, name || email.split('@')[0]);
      }
      onClose();
    } catch (err: any) {
      setError(formatError(err.message));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-paper border border-white/10 p-12 z-[110] shadow-[0_0_100px_rgba(0,0,0,0.8)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-10">
              <div className="space-y-4">
                <span className="label-tiny text-accent">Access Protocol</span>
                <h2 className="text-5xl font-display leading-[0.85] tracking-tighter shadow-text uppercase">
                  {isLogin ? 'Identity Check' : 'Protocol Registration'}
                </h2>
                <p className="text-sm text-white/40 font-bold uppercase tracking-tight leading-relaxed max-w-[280px]">
                  {isLogin 
                    ? "Verify your credentials to access the archive." 
                    : "Establish a new secure identity for the global gear vault."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div className="space-y-2">
                    <label className="label-tiny block">Full Name // ID</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="OPERATIVE NAME"
                        className="w-full bg-white/5 border border-white/10 px-12 py-4 text-sm font-bold tracking-widest uppercase focus:border-accent outline-none transition-colors placeholder:text-white/10"
                      />
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="label-tiny block">Email Gateway</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ACCESS@STRUM.CO"
                      className="w-full bg-white/5 border border-white/10 px-12 py-4 text-sm font-bold tracking-widest uppercase focus:border-accent outline-none transition-colors placeholder:text-white/10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="label-tiny block">Access Key // Password</label>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 px-12 py-4 text-sm font-bold tracking-widest uppercase focus:border-accent outline-none transition-colors placeholder:text-white/10"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-accent/10 border-l-2 border-accent"
                  >
                    <p className="text-[10px] text-accent font-black uppercase tracking-widest leading-normal">
                      {error}
                    </p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-4 py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all transform active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                    />
                  ) : (
                    <LogIn className="w-5 h-5" />
                  )}
                  {isLoading ? 'Processing...' : (isLogin ? 'Initiate Access' : 'Register Protocol')}
                </button>
              </form>

              <div className="space-y-6">
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                  }}
                  className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-accent transition-colors underline underline-offset-8"
                >
                  {isLogin ? 'Request New Registration' : 'Return to Identity Check'}
                </button>
                
                <div className="relative pt-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-paper text-[10px] font-black text-white/20 uppercase tracking-widest">
                      Encryption Active
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button 
                    onClick={onOpenPrivacy}
                    className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20 hover:text-accent transition-colors"
                  >
                    View Privacy Protocol // P-22
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
