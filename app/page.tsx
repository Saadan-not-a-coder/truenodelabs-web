import React from 'react';
import { Shield, Terminal, Zap, Lock, ChevronRight, Server, Code } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl tracking-tight text-white">TrueNode Labs</span>
          </div>
          <a href="mailto:saadan@truenodelabs.com" className="text-sm font-medium hover:text-white transition-colors">
            saadan@truenodelabs.com
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-20 border-b border-slate-800/50">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 border border-blue-500/20">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span>Accepting new engagements for Q3</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Zero-False-Positive Penetration Testing for Fast-Shipping Teams.
          </h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-2xl">
            Automated scanners miss critical business logic flaws. We deliver deep, manual vulnerability research and actionable remediation code so your engineering team can ship securely without slowing down.
          </p>
          <div className="flex items-center space-x-4">
            <a href="mailto:saadan@truenodelabs.com" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center space-x-2">
              <span>Request a Scoping Call</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-b border-slate-800/50">
        <h2 className="text-3xl font-bold text-white mb-12">The Engineering-First Approach</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
            <Code className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Deep Business Logic</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We look beyond OWASP Top 10. We reverse-engineer your application's logic to find complex privilege escalations and persistent flaws that Nessus will never catch.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
            <Zap className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Zero False Positives</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We do not hand you a 50-page PDF of theoretical warnings. Every vulnerability we report is manually verified, exploited, and documented with a reproducible proof-of-concept.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
            <Shield className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">Actionable Remediation</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We speak your developers' language. Our reports include direct architectural advice and code-level remediation steps for modern frameworks.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-white mb-12">Core Capabilities</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-4 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
            <Server className="w-6 h-6 text-slate-400 mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-white">Web Application & API Penetration Testing</h4>
              <p className="text-slate-400 text-sm mt-1">Comprehensive testing of REST/GraphQL APIs, single-page applications, and microservice architectures.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-6 rounded-xl bg-slate-900/50 border border-slate-800">
            <Lock className="w-6 h-6 text-slate-400 mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-white">External Infrastructure Audits</h4>
              <p className="text-slate-400 text-sm mt-1">Mapping and exploitation of external attack surfaces, exposed administrative panels, and misconfigured cloud assets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-950 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Terminal className="w-4 h-4" />
            <span>© {new Date().getFullYear()} TrueNode Labs. All rights reserved.</span>
          </div>
          <div className="flex space-x-6">
            <a href="mailto:saadan@truenodelabs.com" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}