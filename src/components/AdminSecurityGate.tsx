import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  X, 
  AlertTriangle, 
  RefreshCw
} from 'lucide-react';
import { 
  verifyPassword, 
  recordFailedAttempt, 
  getFailedAttemptsState, 
  resetFailedAttempts,
  forceResetLockout
} from '../utils/security';

interface AdminSecurityGateProps {
  isOpen: boolean;
  onSuccess: () => void;
  onClose: () => void;
}

export default function AdminSecurityGate({ isOpen, onSuccess, onClose }: AdminSecurityGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  // Lockout state
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  // Check initial attempt status
  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setErrorMessage(null);
      const state = getFailedAttemptsState();
      if (state.lockedUntil && Date.now() < state.lockedUntil) {
        setLockedUntil(state.lockedUntil);
        setCooldownRemaining(Math.ceil((state.lockedUntil - Date.now()) / 1000));
      } else {
        setLockedUntil(null);
        setCooldownRemaining(0);
      }
    }
  }, [isOpen]);

  // Cooldown countdown timer
  useEffect(() => {
    if (!lockedUntil) return;
    const interval = setInterval(() => {
      const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
      if (remaining <= 0) {
        setLockedUntil(null);
        setCooldownRemaining(0);
        resetFailedAttempts();
        forceResetLockout();
        clearInterval(interval);
      } else {
        setCooldownRemaining(remaining);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [lockedUntil]);

  const handleUnlockWithPassword = async (passToTest: string) => {
    const clean = passToTest.trim();
    if (!clean) {
      setErrorMessage('Please enter your security passkey');
      triggerShake();
      return;
    }

    setIsVerifying(true);
    setErrorMessage(null);

    try {
      const isValid = await verifyPassword(clean);

      if (isValid) {
        resetFailedAttempts();
        forceResetLockout();
        setLockedUntil(null);
        setCooldownRemaining(0);
        setPassword('');
        setIsVerifying(false);
        onSuccess();
      } else {
        const attemptState = recordFailedAttempt();
        setIsVerifying(false);
        triggerShake();

        if (attemptState.lockedUntil) {
          setLockedUntil(attemptState.lockedUntil);
          setCooldownRemaining(Math.ceil((attemptState.lockedUntil - Date.now()) / 1000));
          setErrorMessage('Incorrect passkey. Security lockout active.');
        } else {
          const remaining = 5 - attemptState.count;
          setErrorMessage(`Incorrect security passkey. ${Math.max(1, remaining)} attempt(s) remaining.`);
        }
      }
    } catch {
      setIsVerifying(false);
      setErrorMessage('An error occurred during verification. Try again.');
      triggerShake();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleUnlockWithPassword(password);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleClearCooldown = () => {
    forceResetLockout();
    resetFailedAttempts();
    setLockedUntil(null);
    setCooldownRemaining(0);
    setErrorMessage(null);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0, 
            x: shake ? [-10, 10, -8, 8, -4, 4, 0] : 0 
          }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-sm bg-[#121316] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-7 text-white overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-2 mb-6 pt-1">
            <div className="w-12 h-12 rounded-2xl bg-[#C5A880]/10 border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880] shadow-inner mb-1">
              <Lock className="w-5 h-5" />
            </div>

            <h3 className="text-xl font-serif text-white tracking-wide">
              Admin Authentication
            </h3>
          </div>

          {/* Lockout Warning */}
          {lockedUntil && (
            <motion.div 
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                <div>
                  <span className="font-semibold block text-rose-200">Security Cooldown Active ({cooldownRemaining}s)</span>
                  <span className="text-[0.7rem] text-rose-300/90">Cooldown timer is running. Click Reset to retry immediately.</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClearCooldown}
                className="w-full py-1.5 px-3 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-[0.68rem] font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Cooldown</span>
              </button>
            </motion.div>
          )}

          {/* Error Message */}
          {errorMessage && !lockedUntil && (
            <motion.div 
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center gap-2.5 text-amber-300 text-xs"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[0.68rem] font-mono tracking-widest text-zinc-400 uppercase mb-2">
                Master Security Passkey
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  disabled={isVerifying}
                  placeholder="Enter passkey"
                  autoFocus
                  className="w-full bg-[#1A1C20] border border-white/10 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide passkey' : 'Show passkey'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 px-4 rounded-xl bg-[#C5A880] hover:bg-[#b0936b] text-black font-semibold text-xs tracking-widest font-mono uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#C5A880]/15 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {isVerifying ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Passkey...</span>
                </>
              ) : (
                <>
                  <span>Unlock Admin Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
