import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function SubjectProgress({ subject, progress }) {
  return (
    <Card className="p-4">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-zinc-900">{subject}</h4>
        <span className="text-sm font-medium text-zinc-600">{progress}%</span>
      </div>
      <Progress value={progress} className="h-2" />
    </Card>
  );
}
