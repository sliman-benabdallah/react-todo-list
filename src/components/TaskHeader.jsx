import React from 'react';
import { ListTodo } from 'lucide-react';

export default function TaskHeader({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">My Tasks</h1>
            <p className="text-xs text-gray-500">Keep track of your daily goals</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-800">{completed}</span>
          <span className="text-sm text-gray-400">/{total}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-gray-500 font-medium">
          <span>Progress</span>
          <span>{percentage}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}