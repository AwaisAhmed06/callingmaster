"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Bot, 
  Settings, 
  BarChart, 
  Globe, 
  Clock, 
  CheckCircle,
  Star,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex-col min-h-screen">
      {/* Navbar */}
      <header className="glass fixed top-0 w-full z-50 border-b-0 border-x-0 rounded-none bg-opacity-80">
        <div className="container flex justify-between items-center py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
              <Phone size={18} color="white" />
            </div>
            <span className="font-bold text-xl tracking-tight">CallingMaster</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#use-cases" className="hover:text-primary transition-colors">Use Cases</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm px-4 py-2">
              Get Started
            </Link>
          </div>

          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass absolute top-full left-0 w-full p-4 flex flex-col gap-4 border-t border-card-border">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#use-cases" onClick={() => setIsMobileMenuOpen(false)}>Use Cases</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <Link href="/login" className="text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
            <Link href="/register" className="btn-primary text-center" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
          </div>
        )}
      </header>

      <main className="pt-24 md:pt-32">
        {/* Hero Section */}
        <section className="container text-center py-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-[120px] opacity-20 -z-10"></div>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl mx-auto flex flex-col items-center gap-6"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New: Vapi.ai Integration Live
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight">
              Automate Phone Calls with <br className="hidden md:block"/>
              <span className="text-gradient">Human-Like AI Agents</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground flex-col text-center max-w-2xl px-4">
              Build AI voice assistants that work 24/7. Handle outbound sales calls, answer inbound customer support, and schedule appointments effortlessly—no coding required.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/register" className="btn-primary text-lg px-8 py-4">
                Start Building for Free
              </Link>
              <a href="#features" className="btn-secondary text-lg px-8 py-4">
                See How It Works
              </a>
            </motion.div>
            
            <motion.div variants={fadeIn} className="mt-12 pt-8 border-t border-card-border w-full flex flex-col md:flex-row justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> 100 free minutes included</div>
              <div className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> Setup in 5 minutes</div>
            </motion.div>
          </motion.div>
        </section>

        {/* 3 Step Process */}
        <section id="features" className="py-24 bg-card/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">How it works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Deploy powerful AI voice agents in three simple steps.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-[20%] left-[15%] w-[70%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10"></div>
              
              <div className="glass p-8 relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6 ring-1 ring-primary/50 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                  <Bot size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Build Your Agent</h3>
                <p className="text-muted-foreground">Give your AI agent a name, select a voice, define its language, and write a simple instruction prompt.</p>
              </div>
              
              <div className="glass p-8 relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary mb-6 ring-1 ring-secondary/50 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                  <Settings size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Create a Campaign</h3>
                <p className="text-muted-foreground">Upload your contacts, set active calling hours, and let the AI dial numbers automatically.</p>
              </div>
              
              <div className="glass p-8 relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent mb-6 ring-1 ring-accent/50 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                  <BarChart size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Review Results</h3>
                <p className="text-muted-foreground">Access full call transcripts, audio recordings, and conversion analytics in real-time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-24">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Incredibly human-like conversations</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Our advanced AI engine handles interruptions, detects conversation endings, and mimics human pauses and tone. Your users won't know they're talking to a machine.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-4 items-start">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"><Clock size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">Ultra-low Latency</h4>
                      <p className="text-muted-foreground">Sub-second response times keep conversations natural and flowing without awkward pauses.</p>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"><Globe size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">30+ Global Languages</h4>
                      <p className="text-muted-foreground">Reach local markets natively with over 30 languages and various regional accents.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 blur-3xl -z-10"></div>
                <div className="glass p-6 rounded-2xl">
                  {/* Mockup UI */}
                  <div className="bg-background rounded-lg p-4 border border-card-border overflow-hidden">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-card-border">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 overflow-hidden relative">
                        {/* Audio wave animation abstraction */}
                        <div className="absolute bottom-1 w-1 bg-white/80 h-2 left-2 animate-pulse"></div>
                        <div className="absolute bottom-1 w-1 bg-white/80 h-4 left-4 animate-pulse" style={{animationDelay: "150ms"}}></div>
                        <div className="absolute bottom-1 w-1 bg-white/80 h-3 left-6 animate-pulse" style={{animationDelay: "300ms"}}></div>
                      </div>
                      <div>
                        <div className="font-bold">Sarah (Sales Agent)</div>
                        <div className="text-xs text-success flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span> Active Call
                        </div>
                      </div>
                      <div className="ml-auto text-sm font-mono text-muted-foreground">01:42</div>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                      <div className="flex gap-3 text-muted-foreground">
                        <span className="w-6 shrink-0 font-medium">User:</span>
                        <span>"I'm interested in the SaaS package, but I need it to support multiple branch locations."</span>
                      </div>
                      <div className="flex gap-3 text-primary">
                        <span className="w-6 shrink-0 font-medium">AI:</span>
                        <span>"Absolutely. Our Pro package supports unlimited branch locations, and I can set you up with a demo account right now. Should I send the demo link to this number?"</span>
                      </div>
                      <div className="flex gap-3 text-muted-foreground">
                        <span className="w-6 shrink-0 font-medium">User:</span>
                        <span>"Yes, that would be great."</span>
                      </div>
                      <div className="flex gap-3 text-primary">
                        <span className="w-6 shrink-0 font-medium">AI:</span>
                        <span>"Done! I've texted the link. Let me know if you need help setting it up."</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-card/50">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Start for free, scale when you're ready.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="glass p-8 flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-extrabold mb-6">$0<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                <p className="text-muted-foreground mb-6">Perfect for testing the waters and small personal projects.</p>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 1 AI Agent</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 100 minutes/month</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> Basic analytics</li>
                </ul>
                <Link href="/register" className="btn-secondary w-full text-center">Start Free</Link>
              </div>

              {/* Starter Plan */}
              <div className="glass p-8 flex flex-col relative border-primary shadow-[0_0_30px_rgba(99,102,241,0.15)] transform md:-translate-y-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <div className="text-4xl font-extrabold mb-6">$49<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                <p className="text-muted-foreground mb-6">Ideal for small local businesses getting started with automation.</p>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 3 AI Agents</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 1,000 minutes/month</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> Standard Integrations</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> Email Support</li>
                </ul>
                <Link href="/register" className="btn-primary w-full text-center">Get Started</Link>
              </div>

              {/* Pro Plan */}
              <div className="glass p-8 flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-extrabold mb-6">$149<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                <p className="text-muted-foreground mb-6">For agencies and growing companies needing scale.</p>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 10 AI Agents</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> 5,000 minutes/month</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> Advanced webhooks</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary" /> Priority Support</li>
                </ul>
                <Link href="/register" className="btn-secondary w-full text-center">Contact Sales</Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24">
          <div className="container max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: "Do I need coding skills to build an agent?", a: "Not at all. CallingMaster provides a powerful no-code interface where you can define your agent's behavior purely using text prompts and simple configuration options." },
                { q: "Can I use CallingMaster for outbound cold calls?", a: "Yes. Our Campaign manager allows you to upload lead lists and have your AI agents make outbound calls to prospect, qualify, and book appointments automatically." },
                { q: "Are the voices human-like?", a: "We utilize the latest models (like GPT-4 and ultra-low latency TTS), meaning agents understand context, handle interruptions gracefully, and sound virtually indistinguishable from humans." },
                { q: "Does it support other languages besides English?", a: "Yes, our voice models natively support over 30 languages including Spanish, French, German, Portuguese, and many more." }
              ].map((faq, i) => (
                <div key={i} className="glass p-6 cursor-pointer" onClick={() => toggleFaq(i)}>
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">{faq.q}</h4>
                    <ChevronDown size={20} className={`transform transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </div>
                  {openFaq === i && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 text-muted-foreground"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 -z-10"></div>
          <div className="container text-center max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">Ready to scale your outreach?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Join thousands of businesses automating their phone calls and saving hours of manual labor every single day.
            </p>
            <Link href="/register" className="btn-primary text-xl px-10 py-5">
              Create Your Free Account
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border bg-background pt-16 pb-8">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
                <Phone size={14} color="white" />
              </div>
              <span className="font-bold text-lg">CallingMaster</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              The premium no-code platform to build, manage, and scale AI-powered voice campaigns.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition">Features</a></li>
              <li><a href="#" className="hover:text-primary transition">Integrations</a></li>
              <li><a href="#pricing" className="hover:text-primary transition">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition">About</a></li>
              <li><a href="#" className="hover:text-primary transition">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="container text-center text-muted-foreground text-sm flex items-center justify-center pt-8 border-t border-card-border/50">
          &copy; {new Date().getFullYear()} CallingMaster AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
