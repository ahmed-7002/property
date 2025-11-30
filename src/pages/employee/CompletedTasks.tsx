import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTask } from '../../contexts/TaskContext';
import { TaskCard } from '../../components/TaskCard';
import { CheckCircle2 } from 'lucide-react';

export const CompletedTasks: React.FC = () => {
  const { user } = useAuth();
  const { getTasksByEmployee, deleteTask } = useTask();

  const employeeTasks = user ? getTasksByEmployee(user.id) : [];
  const completedTasks = employeeTasks.filter((t) => t.status === 'completed');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Completed Tasks</h1>
        <p className="text-gray-600 mb-8">You have completed {completedTasks.length} tasks</p>

        {completedTasks.length > 0 ? (
          <div className="space-y-4">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isCompleted={true}
                onDelete={deleteTask}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <CheckCircle2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No completed tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
