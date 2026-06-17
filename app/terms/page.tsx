import React from 'react';
import { Terminal, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Terms() {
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
        <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
        <div className="space-y-6 text-zinc-400 leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">1. Acceptance of Terms</h2>
          <p>By engaging TrueNode Labs for penetration testing, vulnerability assessments, or consulting services, you agree to these terms. If you do not agree, do not use our services.</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Authorization & Rules of Engagement</h2>
          <p>You must have explicit legal authority over the systems, applications, and networks you ask us to test. A formal "Rules of Engagement" (RoE) document must be signed by an authorized representative of your company before any active scanning or exploitation begins.</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Limitation of Liability</h2>
          <p>While our methodologies are designed to be non-destructive, offensive security testing carries inherent risks. TrueNode Labs is not liable for incidental downtime, data loss, or system instability that occurs during the authorized testing window.</p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Deliverables & Payment</h2>
          <p>Deliverables (such as the final Penetration Test Report) will be provided according to the timeline agreed upon in the Statement of Work (SoW). Invoices are due upon receipt unless otherwise specified in your contract.</p>
        </div>
      </main>
    </div>
  );
}