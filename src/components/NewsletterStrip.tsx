import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

export const NewsletterStrip: React.FC = () => {
  const { addSubscriber } = useEnquiry();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      const isNew = addSubscriber(email);
      if (isNew) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMessage('This email is already subscribed to our safari updates!');
      }
    }, 600);
  };

  return (
    <section className="py-12 bg-[#FAF7F0] border-t border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#141310] text-[#FAF7F0] border border-[#D4AF37]/40 p-8 sm:p-12 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 rounded-xs">
          {/* Left Text */}
          <div className="space-y-3 text-center lg:text-left max-w-xl z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#242018] border border-[#D4AF37]/40 text-[#F2C12E] text-[10px] font-bold uppercase tracking-widest rounded-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F2C12E]" />
              <span>Pentagon Quest Dispatch</span>
            </div>
            <h3 className="font-serif italic text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF7F0]">
              Receive Kenya Travel Guides & Exclusive Seasonal Offers
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
              Subscribe to our monthly safari journal for Great Migration updates, wildlife conservation stories, and early access to high-season lodge promotions.
            </p>
          </div>

          {/* Right Form */}
          <div className="w-full lg:w-auto z-10 min-w-[300px] max-w-md">
            {status === 'success' ? (
              <div className="bg-[#1C1A16] border border-[#D4AF37]/40 rounded-xs p-6 text-center space-y-2 animate-in fade-in duration-300">
                <CheckCircle2 className="w-10 h-10 text-[#F2C12E] mx-auto" />
                <h4 className="font-serif italic font-bold text-lg text-[#FAF7F0]">Asante Sana! You're Subscribed</h4>
                <p className="text-stone-300 text-xs font-sans">
                  We've sent a welcome email to your inbox with our 2026 Kenya Safari Planning Handbook.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-xs text-[#F2C12E] uppercase tracking-wider font-bold underline pt-2 inline-block hover:text-white"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#F2C12E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      className="w-full bg-[#1C1A16] text-[#FAF7F0] placeholder-stone-400 text-xs rounded-xs pl-10 pr-4 py-3.5 border border-[#D4AF37]/40 focus:outline-hidden focus:border-[#F2C12E]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="py-3.5 px-6 bg-[#D4AF37] hover:bg-[#F2C12E] text-[#141310] font-bold text-xs uppercase tracking-widest rounded-xs shadow-md transition-colors flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#141310]" />
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </button>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-rose-300 text-xs px-2 pt-1 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold text-center sm:text-left">
                  We respect your privacy. Unsubscribe anytime with 1-click.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
