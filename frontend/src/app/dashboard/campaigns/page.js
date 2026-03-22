"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Plus, Play, Pause, Search, Users, Phone, BarChart2, CheckCircle2, MoreVertical, X, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function CampaignsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [formData, setFormData] = useState({
    name: '', agent: 'Sales Assistant'
  });

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const res = await axios.get('/api/campaigns');
      setCampaigns(res.data.campaigns || []);
    } catch (err) {
      toast.error('Failed to load campaigns');
    }
  };

  const toggleStatus = (id, currentStatus) => {
    if (currentStatus === 'draft') {
      toast.success('Campaign launched!');
      setCampaigns(campaigns.map(c => c.id === id ? { ...c, status: 'active' } : c));
    } else {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      toast.success(`Campaign ${newStatus}`);
      setCampaigns(campaigns.map(c => c.id === id ? { ...c, status: newStatus } : c));
    }
    // In a full implementation, you'd send a PUT/PATCH here
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/campaigns', {
        name: formData.name || 'New Campaign',
        agent: formData.agent,
        contacts: 0
      });
      setCampaigns([res.data.campaign, ...campaigns]);
      setIsModalOpen(false);
      toast.success('Campaign draft created');
      setFormData({ name: '', agent: 'Sales Assistant' });
    } catch (err) {
      toast.error('Failed to create campaign');
    }
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-success/10 text-success border border-success/20',
      paused: 'bg-warning/10 text-warning border border-warning/20',
      draft: 'bg-background/80 text-muted-foreground border border-card-border'
    };
    
    return (
      <div className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md flex items-center gap-1.5 ${styles[status]}`}>
        {status === 'active' && <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>}
        {status}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Campaigns</h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage large-scale automated outbound calling.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2 py-2 px-4 shadow-[0_0_15px_rgba(99,102,241,0.4)]"
        >
          <Plus size={16} /> New Campaign
        </button>
      </div>

      <div className="glass p-4 rounded-xl flex items-center gap-4 mb-6">
        <Search className="text-muted-foreground ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search campaigns..." 
          className="bg-transparent border-none outline-none flex-1 text-foreground placeholder:text-muted-foreground/50"
        />
        <div className="hidden md:flex gap-2 border-l border-card-border pl-4">
          <select className="bg-background border border-card-border rounded-lg px-3 py-1.5 text-sm outline-none">
            <option>All Status</option>
            <option>Active</option>
            <option>Paused</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {campaigns.map((campaign, i) => (
            <motion.div 
              key={campaign.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-5 rounded-2xl flex flex-col lg:flex-row gap-6 items-center hover:border-primary/30 transition-all group"
            >
              <div className="flex-1 w-full space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{campaign.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Settings size={14} className="text-primary"/> Agent: <strong className="text-foreground">{campaign.agent}</strong></span>
                    </div>
                  </div>
                  <StatusBadge status={campaign.status} />
                </div>

                <div className="w-full bg-background/80 h-2 rounded-full overflow-hidden border border-card-border mt-2">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-in-out relative"
                    style={{ width: `${campaign.contacts > 0 ? (campaign.completed/campaign.contacts)*100 : 0}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground font-medium">
                  <span>{campaign.completed.toLocaleString()} calls made</span>
                  <span>{campaign.contacts.toLocaleString()} total contacts</span>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col gap-4 w-full lg:w-48 shrink-0 justify-between lg:justify-center border-t lg:border-t-0 lg:border-l border-card-border pt-4 lg:pt-0 lg:pl-6">
                <div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1 flex items-center gap-1"><BarChart2 size={12}/> Conversion</div>
                  <div className="text-2xl font-bold text-success">{campaign.conversion}%</div>
                </div>
                
                <div className="flex items-center gap-2 self-end lg:self-start">
                  {campaign.status !== 'completed' && (
                    <button 
                      onClick={() => toggleStatus(campaign.id, campaign.status)}
                      className={`btn-secondary p-2 min-w-[100px] flex justify-center gap-2 ${campaign.status === 'draft' ? 'border-primary text-primary' : ''}`}
                    >
                      {campaign.status === 'active' ? <><Pause size={16}/> Pause</> : <><Play size={16}/> {campaign.status === 'draft' ? 'Launch' : 'Resume'}</>}
                    </button>
                  )}
                  <button className="p-2 rounded-full border border-card-border bg-background hover:bg-card-border transition-colors text-muted-foreground">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Basic Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass w-full max-w-lg rounded-2xl relative z-10 shadow-2xl flex flex-col p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2"><Settings className="text-primary"/> Setup Campaign</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Campaign Name</label>
                  <input required type="text" className="input bg-background/50" placeholder="e.g. November Lead Gen" 
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-muted-foreground">Select AI Agent</label>
                  <select className="input bg-background/50 appearance-none text-foreground" value={formData.agent} onChange={e => setFormData({...formData, agent: e.target.value})}>
                    <option className="bg-card">Sales Assistant</option>
                    <option className="bg-card">Dental Receptionist</option>
                    <option className="bg-card">Support Bot</option>
                  </select>
                </div>

                <div className="p-4 border border-dashed border-card-border hover:border-primary/50 transition-colors rounded-xl text-center bg-background/30 cursor-pointer flex flex-col items-center justify-center py-8">
                  <Upload className="text-muted-foreground mb-2" size={24} />
                  <div className="font-medium">Upload Contacts CSV</div>
                  <div className="text-xs text-muted-foreground mt-1">or create an empty draft</div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Create Draft</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
