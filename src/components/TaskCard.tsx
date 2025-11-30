import React from 'react';
import { CheckCircle2, Circle, Trash2, Calendar } from 'lucide-react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onComplete?: (id: string) => void;
  onDelete?: (id: string) => void;
  isCompleted?: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onComplete, onDelete, isCompleted }) => {
  const dueDate = new Date(task.dueDate);
  const isOverdue = dueDate < new Date() && task.status === 'pending';

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div
      className={`p-4 rounded-lg border-2 transition-all ${
        task.status === 'completed'
          ? 'border-green-200 bg-green-50'
          : isOverdue
            ? 'border-red-200 bg-red-50'
            : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onComplete && onComplete(task.id)}
          className="mt-1 flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors"
          title={task.status === 'pending' ? 'Mark as complete' : 'Already completed'}
        >
          {task.status === 'completed' ? (
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3
                className={`font-semibold ${
                  task.status === 'completed'
                    ? 'text-gray-500 line-through'
                    : 'text-gray-900'
                }`}
              >
                {task.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
            </div>
            <button
              onClick={() => onDelete && onDelete(task.id)}
              className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
            <div className={`text-xs flex items-center gap-1 px-2 py-1 rounded ${
              isOverdue ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
            }`}>
              <Calendar className="w-3 h-3" />
              {dueDate.toLocaleDateString()}
            </div>
            {task.status === 'completed' && task.completedAt && (
              <span className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded">
                Completed {new Date(task.completedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
