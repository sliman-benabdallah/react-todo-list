import React from 'react';

export default function TaskFilter({ currentFilter, onFilterChange, onClearCompleted, hasCompleted }) {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-gray-200/60">
      <div className="flex gap-1 bg-gray-100/80 p-1 rounded-xl">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
              currentFilter === filter
                ? 'bg-white text-gray-800 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-red-500 hover:text-red-600 font-medium px-2 py-1 transition-colors"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}