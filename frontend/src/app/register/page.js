"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, ArrowLeft, Lock, Mail, User, Building, CreditCard, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', 
    company: '', website: '',
    plan: 'starter'
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    
    setLoading(true);
    // Simulate API registration
    setTimeout(() => {
      setLoading(false);
      toast.success("Account created successfully!");
      window.location.href = "/dashboard";
    }, 2000);
  };

  const plans = [
    { id: 'free', name: 'Free', price: '$0', limit: '1 Agent, 100 Min' },
    { id: 'starter', name: 'Starter', price: '$49', limit: '3 Agents, 1K Min', popular: true },
    { id: 'pro', name: 'Pro', price: '$149', limit: '10 Agents, 5K Min' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary rounded-full blur-[150px] opacity-10 -z-10"></div>
      
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          <Phone size={18} color="white" />
        </div>
        <span className="font-bold tracking-tight hidden sm:block">CallingMaster</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass w-full max-w-lg p-8 md:p-10 rounded-2xl relative"
      >
        {/* Progress bar */}
        <div className="w-full bg-background/50 h-1 rounded-full mb-8 overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: `${((step - 1) / 3) * 100}%` }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          ></motion.div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {step === 1 && "Create your account"}
            {step === 2 && "Tell us about your business"}
            {step === 3 && "Select your plan"}
          </h1>
          <p className="text-muted-foreground">
            {step === 1 && "Let's get started with CallingMaster"}
            {step === 2 && "Personalize your workspace"}
            {step === 3 && "You can always change this later"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground pl-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="text" required className="input pl-10 bg-background/50" placeholder="John Doe" 
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground pl-1">Work Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="email" required className="input pl-10 bg-background/50" placeholder="john@company.com" 
                      value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground pl-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="password" required className="input pl-10 bg-background/50" placeholder="••••••••" 
                      value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground pl-1">Company Name</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input type="text" required className="input pl-10 bg-background/50" placeholder="Acme Corp" 
                      value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground pl-1">Website URL (Optional)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">https://</span>
                    <input type="text" className="input pl-16 bg-background/50" placeholder="acmecorp.com" 
                      value={formData.website} onChange={e => setFormData({...formData, website: e.target.value})} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 pl-1">We'll use this to help generate your first AI agent.</p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3"
              >
                {plans.map((plan) => (
                  <label 
                    key={plan.id}
                    className={`block flex items-center justify-between p-4 cursor-pointer rounded-xl border transition-all ${
                      formData.plan === plan.id 
                        ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                        : 'border-card-border bg-background/30 hover:bg-background/50'
                    }`}
                    onClick={() => setFormData({...formData, plan: plan.id})}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        formData.plan === plan.id ? 'border-primary' : 'border-muted'
                      }`}>
                        {formData.plan === plan.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                      <div>
                        <div className="font-bold flex items-center gap-2">
                          {plan.name}
                          {plan.popular && <span className="text-[10px] uppercase tracking-wider bg-primary/20 text-primary px-2 py-0.5 rounded-full">POPULAR</span>}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">{plan.limit}</div>
                      </div>
                    </div>
                    <div className="font-bold text-lg">{plan.price}<span className="text-xs font-normal text-muted-foreground">/mo</span></div>
                  </label>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3 mt-8 pt-4">
            {step > 1 && (
              <button 
                type="button" 
                onClick={handleBack}
                className="btn-secondary px-4 py-3 border-transparent"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary flex-1 flex justify-center items-center gap-2 py-3"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  {step === 3 ? 'Complete Setup' : 'Continue'} 
                  {step !== 3 && <ArrowRight size={18} />}
                </>
              )}
            </button>
          </div>
        </form>

        {step === 1 && (
          <p className="text-center text-sm text-muted-foreground mt-8">
            Already have an account? <Link href="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        )}
      </motion.div>
    </div>
  );
}
