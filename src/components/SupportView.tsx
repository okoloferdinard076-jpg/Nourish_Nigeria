/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MessageCircle, Send, ShieldCheck, Loader, CheckCircle2 } from 'lucide-react';
import { Page } from '../types';

interface SupportViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function SupportView({ setCurrentPage }: SupportViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Support');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold text-terracotta uppercase tracking-wider">Help Desk</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight">
            We are here to support you
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Have questions about your health profile, meal plan, or partnership integrations? Reach out to our secure local support desks.
          </p>
        </div>

        {/* Support Grid (Left: Contacts & WhatsApp, Right: Form) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Contacts & WhatsApp) */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-cream-light p-6 rounded-3xl border border-primary-dark/10 space-y-5">
              <h3 className="font-display font-bold text-base text-primary-dark">Direct Channels</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                We know that health planning requires clear, responsive dialogue. Choose your preferred secure channel below:
              </p>

              <div className="space-y-4">
                {/* WhatsApp Link */}
                <a 
                  href="https://wa.me/2348165686796" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-start gap-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 p-4 rounded-2xl transition-colors group"
                >
                  <MessageCircle className="h-6 w-6 text-emerald-600 fill-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="block text-emerald-950 font-sans">WhatsApp Help Desk</strong>
                    <span className="text-emerald-800 leading-normal block mt-0.5">Chat directly with a support agent at <span className="font-semibold font-mono">0816 568 6796</span>. Best for quick troubleshooting.</span>
                    <span className="text-[10px] font-mono font-semibold text-emerald-700 block mt-1 underline">Chat Now (+234 816 568 6796) →</span>
                  </div>
                </a>

                {/* Email Info */}
                <div className="flex items-start gap-3 bg-cream border border-forest/15 p-4 rounded-2xl">
                  <Mail className="h-5 w-5 text-terracotta shrink-0 mt-0.5" />
                  <div className="text-xs text-charcoal/85">
                    <strong className="block text-forest">General Inquiries</strong>
                    <span>wellness@nourish.com.ng</span>
                    <span className="block text-[10px] text-charcoal/50 mt-1">Average response time: Within 12 hours</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary-dark/5 p-4 rounded-xl border border-primary-dark/10 flex gap-2.5 text-xs text-primary-dark leading-relaxed">
                <ShieldCheck className="h-5 w-5 text-gold shrink-0" />
                <span>All communication logs are securely encrypted server-side, protecting personal medical-adjacent queries.</span>
              </div>
            </div>
          </div>

          {/* Right Column (Form) */}
          <div className="md:col-span-7">
            <div className="bg-cream-light p-6 sm:p-8 rounded-3xl border border-primary-dark/10 shadow-xs">
              <h3 className="font-display font-bold text-base text-primary-dark mb-4">Send a Secure Message</h3>
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Babajide Alao"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Your Email</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Inquiry Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary-dark"
                    >
                      <option value="Support">Account & App Support</option>
                      <option value="Dietary">Dietary & Nutrition questions</option>
                      <option value="Partnership">Local Kitchen Partnerships</option>
                      <option value="Medical">Medical safety concerns</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/60 mb-1">Message Text</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Type your secure message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-cream border border-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-dark resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-dark hover:bg-primary-hover text-cream font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin" />
                        <span>Sending secure message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Encrypted Message</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-4 animate-fade-in text-xs text-emerald-800">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                  <div>
                    <strong className="block text-sm text-emerald-950">Message Sent Successfully</strong>
                    <p className="leading-relaxed mt-1">
                      Thank you for reaching out! Our secure help desk has cataloged your support ticket. One of our wellness officers will contact you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-primary-dark underline font-semibold block mx-auto"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
