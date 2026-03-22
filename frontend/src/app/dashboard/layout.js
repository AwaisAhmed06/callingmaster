"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Dashboard as DashboardIcon, 
  Bot, 
  Settings, 
  BarChart, 
  LogOut, 
  Bell, 
  Search, 
  Menu, 
  X,
  CreditCard
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart },
    { name: 'AI Agents', href: '/dashboard/agents', icon: Bot },
    { name: 'Campaigns', href: '/dashboard/campaigns', icon: Settings },
    { name: 'Calls History', href: '/dashboard/calls', icon: Phone },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  ];

  return (
    <div className="flex bg-background min-h-screen font-sans text-foreground">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass border-y-0 border-l-0 rounded-none z-20 h-screen sticky top-0">
        <div className="p-6 flex items-center gap-2 border-b border-card-border">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <Phone size={18} color="white" />
          </div>
          <span className="font-bold tracking-tight text-lg">CallingMaster</span>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="mb-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-3">Overview</div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(99,102,241,0.1)]' 
                      : 'text-muted-foreground hover:bg-background/50 hover:text-foreground'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-primary' : ''} />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-card-border mt-auto">
          <div className="glass p-4 rounded-xl mb-4 text-sm text-center">
            <div className="font-bold mb-1">Starter Plan</div>
            <div className="w-full bg-background h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-gradient-to-r from-primary to-accent h-full w-[24%] rounded-full"></div>
            </div>
            <div className="text-muted-foreground text-xs">240 / 1,000 mins used</div>
          </div>
          
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-muted-foreground hover:bg-error/10 hover:text-error transition-all">
            <LogOut size={20} />
            <span className="font-medium text-sm">Log out</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="glass md:hidden sticky top-0 z-30 px-4 py-3 flex items-center justify-between border-x-0 border-t-0 rounded-none">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
              <Phone size={18} color="white" />
            </div>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-foreground p-2">
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="md:hidden glass absolute top-16 left-4 right-4 z-40 p-4 rounded-2xl flex flex-col gap-2 shadow-2xl border border-card-border"
            >
              <div className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-3">Menu</div>
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-primary/10 text-primary border border-primary/20' 
                        : 'text-muted-foreground hover:bg-background/50'
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
              <div className="h-px bg-card-border my-2 w-full"></div>
              <Link href="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 px-3 py-3 rounded-xl text-error hover:bg-error/10 transition-all">
                <LogOut size={20} />
                <span className="font-medium">Log out</span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Topbar Desktop */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-card-border">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              placeholder="Search campaigns, agents..." 
              className="w-full bg-card/50 border border-card-border pl-10 pr-4 py-2 rounded-full text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full animate-pulse border border-background"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-card-border">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_10px_rgba(99,102,241,0.3)] border border-primary/30">
                JD
              </div>
              <div className="hidden lg:block">
                <div className="text-sm font-bold">John Doe</div>
                <div className="text-xs text-muted-foreground">Acme Corp</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background/50 p-4 md:p-8 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
          {children}
        </main>
      </div>
    </div>
  );
}
