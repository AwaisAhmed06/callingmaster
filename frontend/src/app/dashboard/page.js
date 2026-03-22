"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Bot, Settings, TrendingUp, ArrowUpRight, Clock, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function DashboardOverview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { name: 'Total Calls', value: '14,245', icon: Phone, color: 'text-primary', up: true, change: '12.5%' },
    { name: 'Active Agents', value: '3', icon: Bot, color: 'text-secondary', up: true, change: '100%' },
    { name: 'Campaigns', value: '2', icon: Settings, color: 'text-accent', up: false, change: '3.2%' },
    { name: 'Avg Duration', value: '01:42', icon: Clock, color: 'text-success', up: true, change: '4.1%' },
  ];

  const chartData = [
    { name: 'Mon', calls: 145 },
    { name: 'Tue', calls: 302 },
    { name: 'Wed', calls: 240 },
    { name: 'Thu', calls: 412 },
    { name: 'Fri', calls: 280 },
    { name: 'Sat', calls: 80 },
    { name: 'Sun', calls: 45 },
  ];

  const activityFeed = [
    { time: '10 mins ago', title: 'Call completed successfully', user: '+1 (555) 012-3492', agent: 'Support Agent' },
    { time: '1 hour ago', title: 'Campaign finished', user: 'Q3 Outreach', agent: 'Sales Pro' },
    { time: '3 hours ago', title: 'New agent created', user: 'Dental Receptionist', agent: 'System' },
    { time: 'Yesterday', title: 'Payment processed', user: 'Starter Plan ($49)', agent: 'Stripe' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1 text-sm">Welcome back, John. Here's what's happening today.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 py-2 px-4 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
          <Plus size={16} /> New Campaign
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="glass p-5 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-all cursor-default"
          >
            <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity ${stat.color} scale-150 translate-x-4 -translate-y-4`}>
              <stat.icon size={80} />
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl bg-background/50 flex items-center justify-center ${stat.color} border border-card-border`}>
                <stat.icon size={20} />
              </div>
              <div className="font-medium text-muted-foreground">{stat.name}</div>
            </div>
            
            <div className="flex items-end justify-between">
              <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
              <div className={`flex items-center text-xs font-semibold ${stat.up ? 'text-success' : 'text-error'} bg-background/80 px-2 py-1 rounded border border-card-border`}>
                {stat.up ? <ArrowUpRight size={14} className="mr-1" /> : <TrendingUp size={14} className="mr-1 transform rotate-180" />}
                {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Weekly Call Volume</h3>
            <select className="bg-background/80 border border-card-border rounded-lg px-3 py-1.5 text-sm outline-none focus:border-primary text-foreground focus:ring-1 focus:ring-primary/50">
              <option>Last 7 Days</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          
          <div className="flex-1 w-full h-[300px]">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                    }}
                    itemStyle={{ color: '#6366f1', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="calls" radius={[6, 6, 0, 0]} maxBarSize={40}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#6366f1' : 'rgba(99, 102, 241, 0.4)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass p-6 rounded-2xl flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Recent Activity</h3>
            <button className="text-primary text-sm font-medium hover:underline">View All</button>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scroll">
            {activityFeed.map((item, i) => (
              <div key={i} className="flex gap-4 relative">
                {i !== activityFeed.length - 1 && (
                  <div className="absolute top-8 left-4 bottom-0 w-px bg-card-border -translate-x-1/2"></div>
                )}
                <div className="w-8 h-8 rounded-full bg-background border border-card-border flex flex-shrink-0 items-center justify-center z-10 text-primary">
                  <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                </div>
                <div className="pb-1">
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{item.user}</span>
                    <span className="w-1 h-1 rounded-full bg-card-border"></span>
                    <span className="text-xs font-medium text-primary/80">{item.agent}</span>
                  </div>
                  <p className="text-xs text-muted mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
