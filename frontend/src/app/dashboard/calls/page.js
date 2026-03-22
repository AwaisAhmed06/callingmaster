"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneCall, PhoneOff, PhoneForwarded, Search, Calendar, ChevronDown, Download, Filter, Play, MoreVertical, X } from 'lucide-react';

export default function CallsPage() {
  const [selectedCall, setSelectedCall] = useState(null);
  
  const calls = [
    { id: 'CAL-8923', number: '+1 (555) 019-8234', agent: 'Sales Assistant', duration: '05:24', status: 'completed', date: 'Today, 10:42 AM', cost: '$0.54', sentiment: 'positive' },
    { id: 'CAL-8924', number: '+1 (555) 923-1045', agent: 'Sales Assistant', duration: '00:00', status: 'missed', date: 'Today, 10:30 AM', cost: '$0.00', sentiment: 'neutral' },
    { id: 'CAL-8925', number: '+1 (415) 882-9931', agent: 'Support Bot', duration: '12:05', status: 'transferred', date: 'Yesterday, 4:15 PM', cost: '$1.21', sentiment: 'neutral' },
    { id: 'CAL-8926', number: '+44 20 7123 4567', agent: 'Dental Receptionist', duration: '02:30', status: 'completed', date: 'Yesterday, 2:00 PM', cost: '$0.25', sentiment: 'positive' },
    { id: 'CAL-8927', number: '+1 (555) 332-9011', agent: 'Sales Assistant', duration: '08:45', status: 'completed', date: 'Oct 24, 11:30 AM', cost: '$0.88', sentiment: 'negative' },
    { id: 'CAL-8928', number: '+1 (212) 555-0198', agent: 'Support Bot', duration: '01:15', status: 'completed', date: 'Oct 24, 9:15 AM', cost: '$0.12', sentiment: 'positive' },
  ];

  const StatusIcon = ({ status }) => {
    switch (status) {
      case 'completed': return <div className="w-8 h-8 rounded-full bg-success/10 text-success flex items-center justify-center"><PhoneCall size={16} /></div>;
      case 'missed': return <div className="w-8 h-8 rounded-full bg-error/10 text-error flex items-center justify-center"><PhoneOff size={16} /></div>;
      case 'transferred': return <div className="w-8 h-8 rounded-full bg-warning/10 text-warning flex items-center justify-center"><PhoneForwarded size={16} /></div>;
      default: return <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center"><Phone size={16} /></div>;
    }
  };

  const SentimentBadge = ({ sentiment }) => {
    const styles = {
      positive: 'bg-success/10 text-success border-success/20',
      neutral: 'bg-background text-muted-foreground border-card-border',
      negative: 'bg-error/10 text-error border-error/20'
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold border ${styles[sentiment]}`}>
        {sentiment}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Call History</h1>
          <p className="text-muted-foreground mt-1 text-sm">Review transcripts, recordings, and analytics for every call.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2 py-2 px-4">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="glass p-2 rounded-xl flex flex-col md:flex-row items-center gap-2 mb-6">
        <div className="flex items-center gap-2 w-full md:w-auto flex-1 px-2">
          <Search className="text-muted-foreground" size={18} />
          <input 
            type="text" 
            placeholder="Search by phone number or ID..." 
            className="bg-transparent border-none outline-none w-full py-2 text-sm text-foreground placeholder:text-muted-foreground/50"
          />
        </div>
        
        <div className="flex w-full md:w-auto gap-2 border-t md:border-t-0 md:border-l border-card-border pt-2 md:pt-0 md:pl-2">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm bg-background/50 hover:bg-background rounded-lg border border-card-border transition-colors text-muted-foreground">
            <Filter size={16} /> Filter
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm bg-background/50 hover:bg-background rounded-lg border border-card-border transition-colors text-muted-foreground">
            <Calendar size={16} /> Date Range <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-card-border">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-background/80 border-b border-card-border text-muted-foreground">
              <tr>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Contact Number</th>
                <th className="px-6 py-4 font-medium">AI Agent</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium">Duration</th>
                <th className="px-6 py-4 font-medium">Sentiment</th>
                <th className="px-6 py-4 font-medium">Cost</th>
                <th className="px-6 py-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border">
              {calls.map((call, i) => (
                <motion.tr 
                  key={call.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedCall(call)}
                  className="hover:bg-primary/5 cursor-pointer transition-colors group"
                >
                  <td className="px-6 py-4">
                    <StatusIcon status={call.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground">{call.number}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{call.id}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{call.agent}</td>
                  <td className="px-6 py-4 text-muted-foreground">{call.date}</td>
                  <td className="px-6 py-4 font-mono text-muted-foreground">{call.duration}</td>
                  <td className="px-6 py-4">
                    <SentimentBadge sentiment={call.sentiment} />
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{call.cost}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call Details Drawer/Modal */}
      <AnimatePresence>
        {selectedCall && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={() => setSelectedCall(null)} />
            
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="glass w-full max-w-lg h-full border-l border-card-border rounded-none relative z-10 shadow-2xl flex flex-col pt-16 md:pt-0"
            >
              <div className="p-6 border-b border-card-border flex justify-between items-start bg-background/50">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{selectedCall.number}</h2>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{selectedCall.date}</span>
                    <span className="w-1 h-1 rounded-full bg-card-border"></span>
                    <span>{selectedCall.id}</span>
                  </div>
                </div>
                <button onClick={() => setSelectedCall(null)} className="p-2 bg-background border border-card-border rounded-full hover:bg-card-border text-foreground transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 border-b border-card-border bg-card/30">
                <div className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Audio Recording</div>
                <div className="bg-background border border-card-border rounded-xl p-3 flex items-center gap-4">
                  <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0 hover:bg-secondary transition-colors shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    <Play size={18} fill="currentColor" className="ml-1" />
                  </button>
                  <div className="flex-1">
                    <div className="w-full bg-card-border h-1.5 rounded-full mb-2">
                      <div className="bg-primary w-1/3 h-full rounded-full"></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground font-mono">
                      <span>00:45</span>
                      <span>{selectedCall.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 custom-scroll bg-background/20">
                <div className="font-bold mb-6 text-sm uppercase tracking-wider text-muted-foreground">Transcript</div>
                
                <div className="space-y-6">
                  {selectedCall.status !== 'missed' ? (
                    <>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 border border-primary/30"><Phone size={14} /></div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1 font-medium">{selectedCall.agent}</div>
                          <div className="glass px-4 py-3 rounded-2xl rounded-tl-sm text-sm border-primary/20 bg-primary/5">
                            Hi, am I speaking with the business owner?
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 flex-row-reverse">
                        <div className="w-8 h-8 rounded-full bg-card border border-card-border flex items-center justify-center shrink-0 text-muted-foreground">U</div>
                        <div className="flex flex-col items-end">
                          <div className="text-xs text-muted-foreground mb-1 font-medium">User</div>
                          <div className="glass px-4 py-3 rounded-2xl rounded-tr-sm text-sm bg-card border-card-border">
                            Yes, this is John. Who's calling?
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 border border-primary/30"><Phone size={14} /></div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1 font-medium">{selectedCall.agent}</div>
                          <div className="glass px-4 py-3 rounded-2xl rounded-tl-sm text-sm border-primary/20 bg-primary/5">
                            Hi John, I'm calling from Acme Corp regarding the SaaS tools inquiry you submitted earlier today. Do you have a quick minute?
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-muted-foreground py-8 italic flex flex-col items-center gap-2">
                      <PhoneOff size={32} className="opacity-50" />
                      No transcript available. Call was not answered.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
