import React from 'react';
import { Card } from '@/components/ui/card';
import { Flame } from 'lucide-react';

export default function StreakCard({ streak }) {
  return (
    <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
      <div className="flex items-center gap-4">
        <div className="text-4xl">
          <Flame className="h-10 w-10 text-orange-600 fill-orange-600" />
        </div>
        <div>
          <p className="text-sm text-orange-700">Current Streak</p>
          <p className="text-3xl font-bold text-orange-900">{streak || 0} days</p>
        </div>
      </div>
    </Card>
  );
}
