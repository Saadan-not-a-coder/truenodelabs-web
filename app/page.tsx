import React from 'react';
import { Shield, Terminal, Zap, Lock, ChevronRight, Server, Code, Crosshair, FileText, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
      
      {/* 100% Reliable Custom CSS & Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700;800&display=swap');
        
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        
        /* Smooth Slide-Up Reveal */
        @keyframes revealUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal {
          animation: revealUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0;
        }

        /* Continuous Moving Grid */
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        .animate-grid {
          animation: gridMove 3s linear infinite;
        }
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        /* Staggered Delays */
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
      `}} />

      {/* Background Layer: Glows & Moving Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020617]">
        {/* Deep Blue/Cyan Orbs */}
        <div className="absolute top-[-10%] left-1/4 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute top-[20%] right-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
        
        {/* Animated Grid masked to fade out at the edges */}
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_60%,transparent_100%)]">
          <div className="absolute inset-[-50px] bg-grid-pattern animate-grid" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#020617]/50 backdrop-blur-xl sticky top-0 z-50 animate-reveal">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center border border-white/20 shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all duration-300">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">TrueNode Labs</span>
          </a>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
            <a href="#methodology" className="hover:text-white transition-colors duration-200">Methodology</a>
            <a href="#capabilities" className="hover:text-white transition-colors duration-200">Capabilities</a>
          </div>
          <a href="mailto:saadan@truenodelabs.com" className="text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 px-5 py-2 rounded-lg transition-all duration-300 shadow-lg">
            Initiate Contact
          </a>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-24">
          <div className="max-w-4xl relative">
            <div className="animate-reveal inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-8 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(6,182,212,1)]"></span>
              <span>Boutique Security Engineering</span>
            </div>
            
            <h1 className="animate-reveal delay-100 font-display text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500 tracking-tight leading-[1.1] mb-8">
              We break your business logic before <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 italic font-serif">they</span> do.
            </h1>
            
            <p className="animate-reveal delay-200 text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl font-light">
              Automated scanners are a compliance theater. TrueNode Labs delivers deep, manual vulnerability research and weaponized proof-of-concepts for fast-shipping engineering teams.
            </p>
            
            <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="mailto:saadan@truenodelabs.com" className="group w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] hover:-translate-y-1 flex items-center justify-center space-x-2">
                <span>Request a Scoping Call</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#report" className="group w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-2 backdrop-blur-sm">
                <FileText className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                <span>View Sample Report</span>
              </a>
            </div>
          </div>
        </section>

        {/* Social Proof / Metrics Ribbon */}
        <div className="animate-reveal delay-400 border-y border-white/5 bg-gradient-to-r from-transparent via-blue-900/10 to-transparent">
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-cyan-500/80 font-medium uppercase tracking-widest mb-6 md:mb-0">Engineering-Grade Delivery</p>
            <div className="flex space-x-12 md:space-x-24 text-slate-400 font-display font-semibold">
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-cyan-400 transition-colors duration-300">0</span><span className="text-xs uppercase tracking-wider text-slate-500">False Positives</span></div>
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-cyan-400 transition-colors duration-300">100%</span><span className="text-xs uppercase tracking-wider text-slate-500">Manual Testing</span></div>
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-cyan-400 transition-colors duration-300">&lt;24h</span><span className="text-xs uppercase tracking-wider text-slate-500">Critical Alerts</span></div>
            </div>
          </div>
        </div>

        {/* Bento Grid Features */}
        <section id="methodology" className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16 animate-reveal delay-200">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">The TrueNode Standard</h2>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">We do not pass off PDF scanner outputs as penetration tests. Every engagement is a surgical strike on your application's logic.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Big Feature Card */}
            <div className="animate-reveal delay-300 md:col-span-2 p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-500 group backdrop-blur-md relative overflow-hidden shadow-2xl hover:shadow-[0_0_40px_-15px_rgba(6,182,212,0.3)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-opacity opacity-0 group-hover:opacity-100 duration-700"></div>
              
              <div className="relative z-10">
                <Code className="w-10 h-10 text-cyan-400 mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">Business Logic Exploitation</h3>
                <p className="text-slate-400 leading-relaxed max-w-lg mb-10 text-lg">
                  Automated tools can't understand context. We manually chain low-severity issues to achieve critical impact, focusing on complex privilege escalations, tenant isolation bypasses, and financial logic flaws.
                </p>
                
                {/* MacOS Terminal Mockup */}
                <div className="bg-[#0b0f19] rounded-xl border border-slate-800 p-5 font-mono text-sm shadow-2xl group-hover:border-cyan-900/50 transition-colors duration-500">
                  <div className="flex space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <div className="text-slate-500 mb-2">~ $ ./exploit_tenant_bypass.py --target api.client.com</div>
                  <div className="text-cyan-400 mb-1 opacity-90">[+] Authenticated as low-privilege user (tenant_A)</div>
                  <div className="text-cyan-400 mb-1 opacity-90">[+] Injecting parameter pollution payload...</div>
                  <div className="text-[#27c93f] mt-2 font-bold drop-shadow-[0_0_8px_rgba(39,201,63,0.5)]">[!] SUCCESS: Session hijacked for admin@tenant_B</div>
                </div>
              </div>
            </div>

            {/* Small Feature Card 1 */}
            <div className="animate-reveal delay-400 p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-500 group backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(6,182,212,0.2)]">
              <Crosshair className="w-10 h-10 text-cyan-400 mb-8 group-hover:rotate-90 transition-transform duration-700 ease-in-out" />
              <h3 className="font-display text-2xl font-bold text-white mb-4">Zero False Positives</h3>
              <p className="text-slate-400 leading-relaxed">
                Your engineering time is expensive. We manually verify and filter every single finding. If we report it, it is a real vulnerability that can be exploited by an adversary today.
              </p>
            </div>

            {/* Small Feature Card 2 */}
            <div className="animate-reveal delay-500 p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-500 group backdrop-blur-md md:col-span-1 hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(6,182,212,0.2)]">
              <Zap className="w-10 h-10 text-cyan-400 mb-8 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="font-display text-2xl font-bold text-white mb-4">Actionable Patches</h3>
              <p className="text-slate-400 leading-relaxed">
                We don't just point out the broken windows. Our reports include exact code snippets, architectural advice, and specific framework configurations to fix the root cause permanently.
              </p>
            </div>

            {/* Wide Feature Card */}
            <div className="animate-reveal delay-300 md:col-span-2 p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900/60 transition-all duration-500 group backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-8 hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(6,182,212,0.2)]">
              <div>
                <Activity className="w-10 h-10 text-white mb-6 group-hover:text-cyan-400 transition-colors duration-500" />
                <h3 className="font-display text-2xl font-bold text-white mb-3">Continuous Communication</h3>
                <p className="text-slate-400 leading-relaxed max-w-md">
                  We don't disappear for two weeks and hand you a PDF. You get a dedicated Slack/Teams channel, daily progress updates, and immediate alerting for critical (P1) findings.
                </p>
              </div>
              <a href="mailto:saadan@truenodelabs.com" className="flex-shrink-0 bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-slate-200 hover:scale-105 transition-all duration-300 shadow-xl">
                Book a Consultation
              </a>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="capabilities" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="mb-16 animate-reveal delay-200">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Core Capabilities</h2>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">We specialize in securing the modern tech stack, from monolithic web applications to sprawling cloud environments.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="animate-reveal delay-300 p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 transition-all duration-500 group backdrop-blur-md">
              <Terminal className="w-8 h-8 text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="text-xl font-bold text-white mb-3 font-display">Web & API Penetration Testing</h4>
              <p className="text-slate-400 leading-relaxed text-sm">Deep-dive manual testing of REST/GraphQL APIs, single-page applications, and complex microservice architectures to uncover authentication bypasses and injection flaws.</p>
            </div>
            
            <div className="animate-reveal delay-400 p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-blue-500/40 transition-all duration-500 group backdrop-blur-md">
              <Lock className="w-8 h-8 text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="text-xl font-bold text-white mb-3 font-display">SOC2 & Compliance Readiness</h4>
              <p className="text-slate-400 leading-relaxed text-sm">Actionable, auditor-approved penetration test reports that satisfy SOC2, HIPAA, and ISO 27001 requirements so you can close enterprise deals without friction.</p>
            </div>
            
            <div className="animate-reveal delay-300 p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/40 transition-all duration-500 group backdrop-blur-md">
              <Server className="w-8 h-8 text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="text-xl font-bold text-white mb-3 font-display">Cloud Infrastructure Audits</h4>
              <p className="text-slate-400 leading-relaxed text-sm">Comprehensive reviews of AWS, GCP, and Azure environments. We identify misconfigured IAM roles, exposed storage buckets, and weak tenant isolation boundaries.</p>
            </div>
            
            <div className="animate-reveal delay-400 p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-blue-500/40 transition-all duration-500 group backdrop-blur-md">
              <Shield className="w-8 h-8 text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="text-xl font-bold text-white mb-3 font-display">Continuous Security (PTaaS)</h4>
              <p className="text-slate-400 leading-relaxed text-sm">Hackers don't sleep after an annual pentest. We provide ongoing, monthly vulnerability scanning combined with manual validation to secure your CI/CD pipeline.</p>
            </div>
          </div>
        </section>

        {/* Fixed Footer with Clean Links */}
        <footer className="border-t border-white/10 bg-[#020617] py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center border border-slate-800">
                <Terminal className="w-4 h-4 text-slate-400" />
              </div>
              <span className="font-medium">© {new Date().getFullYear()} TrueNode Labs. High-Assurance Security.</span>
            </div>
            
            <div className="flex space-x-8 font-medium">
              <a href="/privacy" className="hover:text-white transition-colors duration-300">Privacy</a>
              <a href="/terms" className="hover:text-white transition-colors duration-300">Terms</a>
              <a href="mailto:saadan@truenodelabs.com" className="text-cyan-500 hover:text-cyan-400 transition-colors duration-300">saadan@truenodelabs.com</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}