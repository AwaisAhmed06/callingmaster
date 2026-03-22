"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Plus, Search, Edit2, Play, Square, MoreVertical, X, Save, Mic, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function AgentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [agents, setAgents] = useState([]);
  const [formData, setFormData] = useState({
    name: '', desc: '', voice: 'alloy', lang: 'en',
    systemPrompt: '', firstMessage: '', model: 'gpt-4-turbo'
  });

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const res = await axios.get('/api/agents');
      setAgents(res.data.agents || []);
    } catch (err) {
      toast.error('Failed to load agents');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/agents', {
        name: formData.name || 'New Agent',
        desc: formData.desc || 'Custom AI Agent',
        voice: formData.voice.charAt(0).toUpperCase() + formData.voice.slice(1),
        lang: formData.lang === 'en' ? 'English' : 'Other'
      });
      setAgents([res.data.agent, ...agents]);
      setIsModalOpen(false);
      toast.success('Agent created successfully!');
      setFormData({ name: '', desc: '', voice: 'alloy', lang: 'en', systemPrompt: '', firstMessage: '', model: 'gpt-4-turbo' });
    } catch (err) {
      toast.error('Failed to save agent');
    }
  };

  const toggleStatus = (id) => {
    setAgents(agents.map(a => {
      if (a.id === id) {
        const newStatus = a.status === 'active' ? 'paused' : 'active';
        toast.success(`Agent ${a.name} ${newStatus === 'active' ? 'activated' : 'paused'}`);
        return { ...a, status: newStatus };
      }
      return a;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">AI Agents</h1>
          <p className="text-muted-foreground mt-1 text-sm">Create and manage your AI voice assistants.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2 py-2 px-4 shadow-[0_0_15px_rgba(99,102,241,0.4)]"
        >
          <Plus size={16} /> Create Agent
        </button>
      </div>

      <div className="glass p-4 rounded-xl flex items-center gap-4 mb-6">
        <Search className="text-muted-foreground ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search agents by name or description..." 
          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {agents.map((agent, i) => (
            <motion.div 
              key={agent.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
              className="glass p-6 rounded-2xl relative flex flex-col hover:border-primary/40 transition-colors group"
            >
              <div className="absolute top-4 right-4 flex gap-2">
                <button 
                  onClick={() => toggleStatus(agent.id)}
                  className={`p-2 rounded-lg 
                    ${agent.status === 'active' 
                      ? 'bg-success/10 text-success hover:bg-success/20 border border-success/20' 
                      : 'bg-background/80 text-foreground border border-card-border hover:bg-background'
                    } transition-colors`}
                  title={agent.status === 'active' ? 'Pause Agent' : 'Activate Agent'}
                >
                  {agent.status === 'active' ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <button className="p-2 rounded-lg bg-background/50 border border-card-border hover:bg-background/80 transition-colors text-muted-foreground hover:text-foreground">
                  <MoreVertical size={16} />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-4 mt-2">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border
                  ${agent.status === 'active' ? 'bg-primary/20 border-primary/30 text-primary shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'bg-background border-card-border text-muted-foreground'}
                `}>
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{agent.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`}></span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">{agent.status}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6 line-clamp-2 min-h-[40px]">{agent.desc}</p>

              <div className="grid grid-cols-2 gap-2 mb-6 text-sm">
                <div className="bg-background/50 border border-card-border p-2.5 rounded-lg flex flex-col items-center justify-center text-center">
                  <span className="text-muted-foreground text-xs mb-1">Voice</span>
                  <span className="font-medium flex items-center gap-1"><Mic size={12} className="text-primary"/> {agent.voice}</span>
                </div>
                <div className="bg-background/50 border border-card-border p-2.5 rounded-lg flex flex-col items-center justify-center text-center">
                  <span className="text-muted-foreground text-xs mb-1">Language</span>
                  <span className="font-medium">{agent.lang}</span>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-card-border flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone size={14} />
                  <span>{agent.calls.toLocaleString()} total calls</span>
                </div>
                <button className="text-primary font-medium hover:underline text-xs flex items-center gap-1">
                  <Edit2 size={12} /> Edit
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl relative z-10 shadow-2xl flex flex-col custom-scroll"
            >
              <div className="sticky top-0 bg-card/90 backdrop-blur-md px-6 py-4 border-b border-card-border flex justify-between items-center z-20">
                <h2 className="text-xl font-bold flex items-center gap-2"><Bot className="text-primary"/> Create AI Agent</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground bg-background rounded-full p-1 border border-card-border">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Agent Name</label>
                    <input required type="text" className="input bg-background/50" placeholder="e.g. Support Bot Sarah" 
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Description</label>
                    <input type="text" className="input bg-background/50" placeholder="What does this agent do?" 
                      value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Voice Persona</label>
                    <select className="input bg-background/50 appearance-none text-foreground" value={formData.voice} onChange={e => setFormData({...formData, voice: e.target.value})}>
                      <option value="alloy" className="bg-card text-foreground">Alloy (Neutral)</option>
                      <option value="echo" className="bg-card text-foreground">Echo (Male)</option>
                      <option value="fable" className="bg-card text-foreground">Fable (British Male)</option>
                      <option value="nova" className="bg-card text-foreground">Nova (Female)</option>
                      <option value="onyx" className="bg-card text-foreground">Onyx (Deep Male)</option>
                      <option value="shimmer" className="bg-card text-foreground">Shimmer (Confident Female)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Language</label>
                    <select className="input bg-background/50 appearance-none" value={formData.lang} onChange={e => setFormData({...formData, lang: e.target.value})}>
                      <option value="en" className="bg-card text-foreground">English</option>
                      <option value="es" className="bg-card text-foreground">Spanish</option>
                      <option value="fr" className="bg-card text-foreground">French</option>
                      <option value="de" className="bg-card text-foreground">German</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-card-border pt-6">
                  <h3 className="font-bold text-lg mb-4">Prompt Engineering</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-muted-foreground">First Message</label>
                      <input required type="text" className="input bg-background/50" placeholder="Hi, this is Sarah from Acme Corp. How can I help you today?" 
                        value={formData.firstMessage} onChange={e => setFormData({...formData, firstMessage: e.target.value})} />
                      <p className="text-xs text-muted-foreground mt-1.5 pl-1">What the agent says immediately after the call connects.</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-muted-foreground flex justify-between">
                        <span>System Prompt</span>
                        <span className="text-primary cursor-pointer hover:underline">Use Template</span>
                      </label>
                      <textarea required className="input bg-background/50 min-h-[150px] resize-y custom-scroll" placeholder="You are a helpful customer support agent for Acme Corp. Your goal is to ascertain the customer's problem and schedule a callback if necessary. You should always be polite and concise..." 
                        value={formData.systemPrompt} onChange={e => setFormData({...formData, systemPrompt: e.target.value})}></textarea>
                      <p className="text-xs text-muted-foreground mt-1.5 pl-1">Detailed instructions on persona, behavior, objections handling, and goals.</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-card-border pt-6 pb-2">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="text-sm text-muted-foreground">Model Configuration:</div>
                      <select className="bg-background border border-card-border text-xs rounded-md px-2 py-1 outline-none">
                        <option value="gpt-4-turbo">GPT-4 Turbo</option>
                        <option value="gpt-3.5-turbo">GPT-3.5 (Faster)</option>
                      </select>
                    </div>
                    
                    <div className="flex gap-3 w-full sm:w-auto">
                      <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary flex-1 sm:flex-none">Cancel</button>
                      <button type="submit" className="btn-primary flex-1 sm:flex-none flex items-center justify-center gap-2">
                        <Save size={16} /> Save Agent
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
