import React from 'react';
import { Terminal, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-blue-500/30">
      <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-blue-500" />
            <span className="font-bold text-sm tracking-tight text-white">TrueNode Labs</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-zinc-400 leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-white mt-12 mb-4">1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you request a scoping call, sign up for a pentest, or communicate with us. This may include your name, email address, company details, and technical infrastructure details necessary for security auditing.</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our offensive security services. Your infrastructure data and vulnerability reports are strictly confidential and are only used for the duration of the engagement unless required for continuous monitoring services (PTaaS).</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Security & NDA</h2>
          <p>As a cybersecurity firm, we treat your data with the highest level of security. All vulnerability findings, reports, and communications are encrypted. We execute a strict Non-Disclosure Agreement (NDA) prior to any engagement.</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:saadan@truenodelabs.com" className="text-blue-500 hover:text-blue-400">saadan@truenodelabs.com</a>.</p>
        </div>
      </main>
    </div>
  );
}