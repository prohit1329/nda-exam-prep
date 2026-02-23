"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, ShoppingCart, UserCheck } from 'lucide-react';

interface FakeAudienceChartProps {
  stats: {
    visitors?: number;
    purchases?: number;
    active_users?: number;
  };
}

export function FakeAudienceChart({ stats }: FakeAudienceChartProps) {
  const data = [
    { name: 'Visitors', value: stats.visitors || 0, icon: Users },
    { name: 'Purchases', value: stats.purchases || 0, icon: ShoppingCart },
    { name: 'Active Users', value: stats.active_users || 0, icon: UserCheck }
  ];

  return (
    <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
      <h3 className="font-bold text-lg mb-4">Platform Statistics</h3>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        {data.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">{item.name}</span>
              </div>
              <span className="text-2xl font-bold">{item.value.toLocaleString()}</span>
            </div>
          );
        })}
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}