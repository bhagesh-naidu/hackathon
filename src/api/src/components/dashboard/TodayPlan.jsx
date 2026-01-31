import React from 'react';
import { Card } from '@/components/ui/card';

export default function TodayPlan({ plan }) {
  if (!plan) {
    return (
      <Card className="p-6">
        <p className="text-zinc-500">No plan for today</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-zinc-900 mb-4">Today's Plan</h3>
      <div className="space-y-2">
        {plan.tasks && plan.tasks.map((task, index) => (
          <div key={index} className="flex items-center gap-2">
            <input type="checkbox" className="rounded" />
            <span className="text-zinc-700">{task}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
