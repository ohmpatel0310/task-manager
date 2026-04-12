'use client';

export default function TaskStats({ total, completed, active, onClearCompleted }) {
  return (
    <div className="flex justify-between items-center mb-4 p-3 bg-gray-50 rounded">
      <div className="text-sm text-gray-600">
        {total} total, {active} active, {completed} completed
      </div>
      {completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-red-600 hover:text-red-800 underline"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}