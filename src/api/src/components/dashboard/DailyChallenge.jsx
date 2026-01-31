import React from 'react';
import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function DailyChallenge() {
  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">Daily Challenge</h3>
          </div>
          <p className="text-sm text-purple-700">Solve 5 practice questions</p>
        </div>
        <div className="text-sm font-semibold text-purple-600">+50 XP</div>
      </div>
    </Card>
  );
}
