"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle2, AlertCircle, Download, Zap } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Billing & Usage</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your subscription, minutes usage, and billing history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Current Plan Card */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity text-primary scale-[2] translate-x-4 -translate-y-4 pointer-events-none">
            <Zap size={120} />
          </div>

          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-sm text-primary font-bold tracking-wider uppercase mb-1 flex items-center gap-2"><Zap size={14}/> Current Plan</div>
              <h2 className="text-3xl font-extrabold mb-1">Starter Plan</h2>
              <div className="text-muted-foreground">$49.00 / month</div>
            </div>
            <span className="px-3 py-1 bg-success/10 text-success text-xs font-bold uppercase tracking-wider rounded-lg border border-success/20">Active</span>
          </div>

          <div className="space-y-4 mb-8">
            <div>
              <div className="flex justify-between text-sm mb-2 font-medium">
                <span>Included Minutes (1,000)</span>
                <span>240 used</span>
              </div>
              <div className="w-full bg-background h-2 rounded-full overflow-hidden border border-card-border">
                <div className="bg-gradient-to-r from-primary to-accent h-full w-[24%] rounded-full relative">
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2 font-medium">
                <span>AI Agents (3)</span>
                <span>3 used</span>
              </div>
              <div className="w-full bg-background h-2 rounded-full overflow-hidden border border-card-border">
                <div className="bg-gradient-to-r from-warning to-error h-full w-full rounded-full relative"></div>
              </div>
              <p className="text-xs text-error mt-1.5 flex items-center gap-1"><AlertCircle size={12}/> You have reached your agent limit.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-card-border">
            <button className="btn-primary">Upgrade Plan</button>
            <button className="btn-secondary text-error hover:border-error/50 hover:bg-error/10">Cancel Subscription</button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="glass p-6 rounded-2xl flex flex-col">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2"><CreditCard size={18} className="text-primary"/> Payment Method</h3>
          
          <div className="bg-background/50 border border-card-border rounded-xl p-4 mb-4 flex items-center gap-4">
            <div className="w-12 h-8 bg-white border border-gray-200 justify-center items-center flex rounded">
              <span className="text-black font-bold italic text-sm">VISA</span>
            </div>
            <div>
              <div className="font-medium text-sm">•••• •••• •••• 4242</div>
              <div className="text-xs text-muted-foreground mt-0.5">Expires 12/26</div>
            </div>
          </div>

          <button className="text-primary text-sm font-medium hover:underline text-left mt-2">Update payment method</button>
          
          <div className="mt-auto pt-6">
            <h4 className="font-bold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Next Invoice</h4>
            <div className="flex justify-between items-end">
              <div className="text-2xl font-bold">$49.00</div>
              <div className="text-sm text-muted-foreground">on Nov 24, 2026</div>
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div className="lg:col-span-3 glass p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Billing History</h3>
            <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1"><Download size={16}/> Download All</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-card-border text-muted-foreground">
                <tr>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {[
                  { date: 'Oct 24, 2026', amount: '$49.00', status: 'Paid', statusColor: 'text-success' },
                  { date: 'Sep 24, 2026', amount: '$49.00', status: 'Paid', statusColor: 'text-success' },
                  { date: 'Aug 24, 2026', amount: '$49.00', status: 'Paid', statusColor: 'text-success' },
                ].map((invoice, i) => (
                  <tr key={i} className="group">
                    <td className="py-4">{invoice.date}</td>
                    <td className="py-4 font-bold">{invoice.amount}</td>
                    <td className="py-4">
                      <span className={`flex items-center gap-1.5 ${invoice.statusColor}`}>
                        <CheckCircle2 size={14} /> {invoice.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <button className="text-primary hover:underline group-hover:font-bold transition-all flex items-center gap-1">
                        PDF <Download size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
