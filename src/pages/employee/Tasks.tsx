import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTask } from '../../contexts/TaskContext';
import { TaskCard } from '../../components/TaskCard';
import { Clock } from 'lucide-react';

export const EmployeeTasks: React.FC = () => {
  const { user } = useAuth();
  const { getTasksByEmployee, completeTask, deleteTask } = useTask();

  const employeeTasks = user ? getTasksByEmployee(user.id) : [];
  const pendingTasks = employeeTasks.filter((t) => t.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Tasks</h1>
        <p className="text-gray-600 mb-8">You have {pendingTasks.length} pending tasks</p>

        {pendingTasks.length > 0 ? (
          <div className="space-y-4">
            {pendingTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={completeTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No pending tasks</p>
          </div>
        )}
      </div>
    </div>
  );
};
