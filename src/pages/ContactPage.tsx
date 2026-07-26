import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Calendar, Users, MessageSquare, Clock } from 'lucide-react';
import { toursData } from '../data/tours';
import { useEnquiry } from '../context/EnquiryContext';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addSubmission, selectedTourForEnquiry } = useEnquiry();

  // Pre-fill preferred tour if available from URL or context
  const initialTourId = searchParams.get('tour') || selectedTourForEnquiry || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredTourId: initialTourId,
    travelDates: '',
    travelersCount: 2,
    experienceInterest: 'Wildlife Safaris',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [lastSubmissionId, setLastSubmissionId] = useState<string>('');

  useEffect(() => {
    const tourFromUrl = searchParams.get('tour');
    if (tourFromUrl) {
      setFormData((prev) => ({ ...prev, preferredTourId: tourFromUrl }));
    }
  }, [searchParams]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Valid email address is required';
    }
    if (!formData.phone.trim()) errs.phone = 'Phone / WhatsApp number is required';
    if (formData.travelersCount < 1) errs.travelersCount = 'Minimum 1 guest required';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Find tour title if selected
    const selectedTourObj = toursData.find((t) => t.id === formData.preferredTourId);
    const tourTitle = selectedTourObj ? selectedTourObj.title : 'Custom Tailor-Made Itinerary';

    setTimeout(() => {
      addSubmission({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        preferredTourId: formData.preferredTourId,
        preferredTourTitle: tourTitle,
        travelDates: formData.travelDates,
        travelersCount: formData.travelersCount,
        experienceInterest: formData.experienceInterest,
        message: formData.message,
      });

      const generatedId = 'ENQ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      setLastSubmissionId(generatedId);
      setStatus('success');
    }, 800);
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen pt-24 sm:pt-28 pb-12 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block">
            LET'S PLAN YOUR TRIP
          </span>
          <h1 className="font-serif italic text-4xl sm:text-5xl font-bold text-[#141310] tracking-tight">
            Contact Our Native Kenya Safari Architects
          </h1>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
            Have questions about tour dates, lodge availability, or custom itineraries? Submit your enquiry below and our Nairobi team will respond within 12 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Info & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#141310] text-white p-8 rounded-xs space-y-6 shadow-lg border border-[#D4AF37]/40">
              <h3 className="font-serif font-bold text-2xl text-[#F2C12E]">
                Pentagon Quest Offices
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-stone-300 font-sans">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F2C12E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-serif">Nairobi Headquarters</strong>
                    <span>Karen Road, Westlands Arcade, Nairobi, Kenya</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F2C12E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-serif">Diani Beach Coast Hub</strong>
                    <span>Beach Road, Ukunda, Diani Beach, Kenya</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#D4AF37]/30">
                  <Phone className="w-5 h-5 text-[#F2C12E] shrink-0" />
                  <div>
                    <strong className="block text-white font-serif">Phone / WhatsApp (24/7)</strong>
                    <a href="tel:+254712345678" className="hover:text-[#F2C12E] transition-colors">
                      +254 (0) 712 345 678
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F2C12E] shrink-0" />
                  <div>
                    <strong className="block text-white font-serif">Direct Email</strong>
                    <a href="mailto:info@pentagonquest.com" className="hover:text-[#F2C12E] transition-colors">
                      info@pentagonquest.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/30 text-xs text-[#F2C12E] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-sans text-stone-300">Response Time: Under 12 Hours Guaranteed</span>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="bg-white rounded-xs overflow-hidden border border-[#D4AF37]/30 shadow-xs aspect-16/10 relative">
              <iframe
                title="Pentagon Quest Nairobi Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.26789728885!2d36.7822!3d-1.286389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d22f28f0c1%3A0x23a1a45a16518174!2sWestlands%2C%20Nairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1710000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-xs border border-[#D4AF37]/30 shadow-sm">
            {status === 'success' ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#141310] text-[#F2C12E] border border-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif font-bold text-3xl text-[#141310]">
                  Asante Sana! Your Enquiry Received
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed font-sans">
                  Thank you, <strong>{formData.name}</strong>. We have received your trip enquiry (Ref: <span className="font-mono font-bold text-[#D4AF37]">{lastSubmissionId}</span>). One of our senior safari architects will send you a personalized itinerary and price quote shortly.
                </p>

                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        preferredTourId: '',
                        travelDates: '',
                        travelersCount: 2,
                        experienceInterest: 'Wildlife Safaris',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-xs bg-[#141310] text-[#F2C12E] hover:bg-[#D4AF37] hover:text-[#141310] text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#E8E2D5] pb-3">
                  <h3 className="font-serif font-bold text-2xl text-[#141310]">
                    Safari & Tour Enquiry Form
                  </h3>
                  <p className="text-xs text-stone-500 font-sans">
                    No payment required. We will confirm lodge availability & pricing first.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Full Name <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border ${
                        errors.name ? 'border-rose-500 bg-rose-50' : 'border-[#D4AF37]/30 focus:border-[#D4AF37]'
                      } focus:outline-hidden`}
                    />
                    {errors.name && <span className="text-[11px] text-rose-600 block font-sans">{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Email Address <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border ${
                        errors.email ? 'border-rose-500 bg-rose-50' : 'border-[#D4AF37]/30 focus:border-[#D4AF37]'
                      } focus:outline-hidden`}
                    />
                    {errors.email && <span className="text-[11px] text-rose-600 block font-sans">{errors.email}</span>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Phone / WhatsApp Number <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border ${
                        errors.phone ? 'border-rose-500 bg-rose-50' : 'border-[#D4AF37]/30 focus:border-[#D4AF37]'
                      } focus:outline-hidden`}
                    />
                    {errors.phone && <span className="text-[11px] text-rose-600 block font-sans">{errors.phone}</span>}
                  </div>

                  {/* Preferred Tour Dropdown */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Preferred Tour Package
                    </label>
                    <select
                      value={formData.preferredTourId}
                      onChange={(e) => setFormData({ ...formData, preferredTourId: e.target.value })}
                      className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
                    >
                      <option value="">-- Custom Tailor-Made Safari --</option>
                      {toursData.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Travel Dates */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Preferred Travel Dates
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. August 15 - 25, 2026"
                      value={formData.travelDates}
                      onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                      className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* Guests Count */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={formData.travelersCount}
                      onChange={(e) => setFormData({ ...formData, travelersCount: parseInt(e.target.value) || 1 })}
                      className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs px-3.5 py-3 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block">
                    Special Wishes, Dietary Needs or Questions
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your group, preferred pace, special occasions (e.g. honeymoon), or specific species on your wishlist..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FAF7F0] text-stone-800 text-xs rounded-xs p-3.5 border border-[#D4AF37]/30 focus:outline-hidden focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 rounded-xs bg-[#141310] hover:bg-[#D4AF37] hover:text-[#141310] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 border border-[#D4AF37]/40 disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <Loader2 className="w-5 h-5 animate-spin text-[#F2C12E]" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#F2C12E]" />
                      <span>Submit Safari Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
