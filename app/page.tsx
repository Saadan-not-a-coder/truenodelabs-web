import React from 'react';
import { Shield, Terminal, Zap, Lock, ChevronRight, Server, Code, Crosshair, FileText, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Injecting Premium Google Fonts & Custom Keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700;800&display=swap');
        
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        
        @keyframes slowPan {
          from { background-position: 0% 0%; }
          to { background-position: 100px 100px; }
        }
        .animate-grid {
          animation: slowPan 20s linear infinite;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
      `}} />

      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Animated Grid Mask */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:40px_40px] animate-grid [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        {/* Core Glowing Orb */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-900/20 blur-[150px] rounded-full opacity-60 mix-blend-screen" />
        {/* Noise overlay for texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay"></div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50 animate-fade-up">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-blue-900 flex items-center justify-center border border-blue-400/30 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">TrueNode Labs</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-400">
            <a href="#methodology" className="hover:text-white transition-colors duration-200">Methodology</a>
            <a href="#capabilities" className="hover:text-white transition-colors duration-200">Capabilities</a>
          </div>
          <a href="mailto:saadan@truenodelabs.com" className="text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/30 px-5 py-2 rounded-lg transition-all duration-300 shadow-lg">
            Initiate Contact
          </a>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-24">
          <div className="max-w-4xl relative">
            <div className="animate-fade-up inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,1)]"></span>
              <span>Boutique Security Engineering</span>
            </div>
            
            <h1 className="animate-fade-up delay-100 font-display text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-500 tracking-tight leading-[1.1] mb-8">
              We break your business logic before <span className="text-white italic font-serif opacity-90">they</span> do.
            </h1>
            
            <p className="animate-fade-up delay-200 text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-2xl font-light">
              Automated scanners are a compliance theater. TrueNode Labs delivers deep, manual vulnerability research and weaponized proof-of-concepts for fast-shipping engineering teams.
            </p>
            
            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="mailto:saadan@truenodelabs.com" className="group w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] hover:-translate-y-1 flex items-center justify-center space-x-2">
                <span>Request a Scoping Call</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#report" className="group w-full sm:w-auto bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-2 backdrop-blur-sm">
                <FileText className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                <span>View Sample Report</span>
              </a>
            </div>
          </div>
        </section>

        {/* Social Proof / Metrics Ribbon */}
        <div className="animate-fade-up delay-400 border-y border-white/5 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent">
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center text-sm">
            <p className="text-zinc-500 font-medium uppercase tracking-widest mb-6 md:mb-0">Engineering-Grade Delivery</p>
            <div className="flex space-x-12 md:space-x-24 text-zinc-400 font-display font-semibold">
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-blue-400 transition-colors duration-300">0</span><span className="text-xs uppercase tracking-wider text-zinc-500">False Positives</span></div>
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-blue-400 transition-colors duration-300">100%</span><span className="text-xs uppercase tracking-wider text-zinc-500">Manual Testing</span></div>
              <div className="flex flex-col items-center group"><span className="text-white text-3xl mb-1 group-hover:text-blue-400 transition-colors duration-300">&lt;24h</span><span className="text-xs uppercase tracking-wider text-zinc-500">Critical Alerts</span></div>
            </div>
          </div>
        </div>

        {/* Bento Grid Features */}
        <section id="methodology" className="max-w-7xl mx-auto px-6 py-32">
          <div className="mb-16 animate-fade-up delay-200">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">The TrueNode Standard</h2>
            <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">We do not pass off PDF scanner outputs as penetration tests. Every engagement is a surgical strike on your application's logic.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Big Feature Card */}
            <div className="animate-fade-up delay-300 md:col-span-2 p-10 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/40 hover:bg-zinc-900/60 transition-all duration-500 group backdrop-blur-md relative overflow-hidden shadow-2xl hover:shadow-[0_0_40px_-15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-opacity opacity-0 group-hover:opacity-100 duration-700"></div>
              
              <div className="relative z-10">
                <Code className="w-10 h-10 text-blue-500 mb-8 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-display text-3xl font-bold text-white mb-4">Business Logic Exploitation</h3>
                <p className="text-zinc-400 leading-relaxed max-w-lg mb-10 text-lg">
                  Automated tools can't understand context. We manually chain low-severity issues to achieve critical impact, focusing on complex privilege escalations, tenant isolation bypasses, and financial logic flaws.
                </p>
                
                {/* Fake Terminal Window */}
                <div className="bg-[#050505] rounded-xl border border-zinc-800 p-5 font-mono text-sm shadow-2xl group-hover:border-zinc-700 transition-colors duration-500">
                  <div className="flex space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                  </div>
                  <div className="text-zinc-500 mb-2">~ $ ./exploit_tenant_bypass.py --target api.client.com</div>
                  <div className="text-blue-400 mb-1 opacity-90">[+] Authenticated as low-privilege user (tenant_A)</div>
                  <div className="text-blue-400 mb-1 opacity-90">[+] Injecting parameter pollution payload...</div>
                  <div className="text-green-400 mt-2 font-bold drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">[!] SUCCESS: Session hijacked for admin@tenant_B</div>
                </div>
              </div>
            </div>

            {/* Small Feature Card 1 */}
            <div className="animate-fade-up delay-400 p-10 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/40 hover:bg-zinc-900/60 transition-all duration-500 group backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(59,130,246,0.2)]">
              <Crosshair className="w-10 h-10 text-blue-400 mb-8 group-hover:rotate-90 transition-transform duration-700 ease-in-out" />
              <h3 className="font-display text-2xl font-bold text-white mb-4">Zero False Positives</h3>
              <p className="text-zinc-400 leading-relaxed">
                Your engineering time is expensive. We manually verify and filter every single finding. If we report it, it is a real vulnerability that can be exploited by an adversary today.
              </p>
            </div>

            {/* Small Feature Card 2 */}
            <div className="animate-fade-up delay-500 p-10 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/40 hover:bg-zinc-900/60 transition-all duration-500 group backdrop-blur-md md:col-span-1 hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(59,130,246,0.2)]">
              <Zap className="w-10 h-10 text-blue-400 mb-8 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="font-display text-2xl font-bold text-white mb-4">Actionable Patches</h3>
              <p className="text-zinc-400 leading-relaxed">
                We don't just point out the broken windows. Our reports include exact code snippets, architectural advice, and specific framework configurations to fix the root cause permanently.
              </p>
            </div>

            {/* Wide Feature Card */}
            <div className="animate-fade-up delay-300 md:col-span-2 p-10 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/40 hover:bg-zinc-900/60 transition-all duration-500 group backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-8 hover:-translate-y-1 hover:shadow-[0_0_30px_-15px_rgba(59,130,246,0.2)]">
              <div>
                <Activity className="w-10 h-10 text-white mb-6 group-hover:text-blue-400 transition-colors duration-500" />
                <h3 className="font-display text-2xl font-bold text-white mb-3">Continuous Communication</h3>
                <p className="text-zinc-400 leading-relaxed max-w-md">
                  We don't disappear for two weeks and hand you a PDF. You get a dedicated Slack/Teams channel, daily progress updates, and immediate alerting for critical (P1) findings.
                </p>
              </div>
              <a href="mailto:saadan@truenodelabs.com" className="flex-shrink-0 bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-zinc-200 hover:scale-105 transition-all duration-300 shadow-xl">
                Book a Consultation
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-black py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-600">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 rounded bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <Terminal className="w-4 h-4 text-zinc-500" />
              </div>
              <span className="font-medium">© {new Date().getFullYear()} TrueNode Labs. High-Assurance Security.</span>
            </div>
            <div className="flex space-x-8 font-medium">
              <a href="/privacy" className="hover:text-white transition-colors duration-300">Privacy</a>
              <a href="/terms" className="hover:text-white transition-colors duration-300">Terms</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
              <a href="mailto:saadan@truenodelabs.com" className="text-blue-500 hover:text-blue-400 transition-colors duration-300">saadan@truenodelabs.com</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}