"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Webhook, Search, Database, Calendar as CalendarIcon, MessageSquare, Zap, Settings, CheckCircle2, ChevronRight, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState([
    { id: 'vapi', name: 'Vapi.ai', desc: 'Core voice AI provider engine.', active: true, icon: Webhook, color: 'text-primary' },
    { id: 'zapier', name: 'Zapier', desc: 'Connect to 5,000+ apps.', active: false, icon: Zap, color: 'text-[#FF4A00]' },
    { id: 'make', name: 'Make.com', desc: 'Advanced workflow automation.', active: true, icon: Settings, color: 'text-[#9400D3]' },
    { id: 'gcal', name: 'Google Calendar', desc: 'Sync appointments directly.', active: false, icon: CalendarIcon, color: 'text-[#4285F4]' },
    { id: 'hubspot', name: 'HubSpot CRM', desc: 'Sync contacts and call logs.', active: false, icon: Database, color: 'text-[#FF7A59]' },
    { id: 'twilio', name: 'Twilio SMS', desc: 'Send automated follow-up texts.', active: true, icon: MessageSquare, color: 'text-[#F22F46]' },
  ]);

  const toggleIntegration = (id) => {
    setIntegrations(integrations.map(i => {
      if (i.id === id) {
        if (i.id === 'vapi') {
          toast.error("Vapi.ai is the core engine and cannot be disabled.", { icon: '⚠️' });
          return i;
        }
        const newState = !i.active;
        toast.success(`${i.name} ${newState ? 'connected' : 'disconnected'}`);
        return { ...i, active: newState };
      }
      return i;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Integrations</h1>
          <p className="text-muted-foreground mt-1 text-sm">Connect your AI agents to your favorite tools and CRMs.</p>
        </div>
      </div>

      <div className="glass p-4 rounded-xl flex items-center gap-4 mb-6">
        <Search className="text-muted-foreground ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search integrations..." 
          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((int, i) => (
          <motion.div 
            key={int.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass p-6 rounded-2xl flex flex-col hover:border-primary/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-background border border-card-border shadow-sm group-hover:scale-105 transition-transform ${int.color}`}>
                <int.icon size={28} />
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={int.active}
                  onChange={() => toggleIntegration(int.id)}
                />
                <div className="w-11 h-6 bg-background border border-card-border rounded-full peer peer-checked:bg-primary peer-checked:border-primary peer-focus:outline-none after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-muted-foreground peer-checked:after:bg-white after:border-card-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
              </label>
            </div>
            
            <h3 className="text-lg font-bold mb-1">{int.name}</h3>
            <p className="text-sm text-muted-foreground mb-6 flex-1 line-clamp-2">{int.desc}</p>
            
            <div className="pt-4 border-t border-card-border mt-auto flex justify-between items-center">
              {int.active ? (
                <div className="flex items-center gap-1.5 text-xs font-bold text-success">
                  <span className="w-2 h-2 rounded-full bg-success"></span> Connected
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-muted"></span> Not Connected
                </div>
              )}
              
              <button className="text-primary text-xs font-medium hover:underline flex items-center gap-1">
                Configure <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Webhooks Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-2">Custom Webhooks</h2>
        <p className="text-muted-foreground mb-6">Send call events (started, completed, transcribed) to your own servers.</p>
        
        <div className="glass p-6 rounded-2xl border border-card-border bg-background/50">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Webhook Endpoint URL</label>
              <input type="url" className="input bg-background/50" placeholder="https://api.yourdomain.com/webhooks/callingmaster" />
            </div>
            <button className="btn-primary py-3 px-6 whitespace-nowrap w-full md:w-auto">Save Endpoint</button>
          </div>
          
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 text-sm bg-card p-2 rounded-lg border border-card-border">
              <input type="checkbox" defaultChecked className="accent-primary" /> Call Started
            </div>
            <div className="flex items-center gap-2 text-sm bg-card p-2 rounded-lg border border-card-border">
              <input type="checkbox" defaultChecked className="accent-primary" /> Call Ended
            </div>
            <div className="flex items-center gap-2 text-sm bg-card p-2 rounded-lg border border-card-border">
              <input type="checkbox" defaultChecked className="accent-primary" /> Transcript Available
            </div>
            <div className="flex items-center gap-2 text-sm bg-card p-2 rounded-lg border border-card-border">
              <input type="checkbox" className="accent-primary" /> Sentiment Analyzed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
