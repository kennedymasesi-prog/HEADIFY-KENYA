import React, { useState } from 'react';
import { motion } from 'motion/react';
import { isValidEmail, sanitize, isRateLimited, isSuspiciousBot, isFilledTooFast } from '../lib/security';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;

    // 🛡️ SECURITY CHECKS
    if (isSuspiciousBot()) {
      console.warn('[Headify] Automated access blocked.');
      return;
    }

    if (isFilledTooFast()) {
      console.warn('[Headify] Human-like interaction required.');
      return;
    }

    const cleanEmail = sanitize(email);
    if (!isValidEmail(cleanEmail)) {
      setStatus('error');
      setMessage('Please enter a valid, professional email.');
      return;
    }

    if (isRateLimited('newsletter_signup', 2)) {
      setStatus('error');
      setMessage('Too many attempts. Please wait a minute.');
      return;
    }

    setStatus('loading');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setMessage('Welcome to the elite guild.');
      setEmail('');
    }, 1200);
  };

  return (
    <section className="bg-[#f5f5f5] py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-[#0A0A0A] uppercase tracking-tight">
              Join the list
            </h3>
            <p className="text-[#555555] mt-1 font-medium">
              Exclusive drops & members-only deals.
            </p>
          </div>
          
          <div className="w-full md:w-auto">
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={handleSubmit}
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white border border-gray-300 px-6 py-4 text-sm focus:outline-none focus:border-accent w-full sm:w-[280px] text-[#0A0A0A]"
                required
                disabled={status === 'loading' || status === 'success'}
              />
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="bg-[#0A0A0A] text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-[#0A0A0A] transition-all whitespace-nowrap disabled:opacity-50"
              >
                {status === 'loading' ? 'Encrypting...' : status === 'success' ? 'Joined' : 'Subscribe'}
              </button>
            </form>
            {message && (
              <p className={`text-[10px] mt-2 font-bold uppercase tracking-widest ${status === 'error' ? 'text-red-500' : 'text-green-600'}`}>
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
