import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Building2, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTask } from '../../contexts/TaskContext';

export const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const { getTasksByEmployee } = useTask();

  const employeeTasks = user ? getTasksByEmployee(user.id) : [];
  const pendingTasks = employeeTasks.filter((t) => t.status === 'pending');
  const completedTasks = employeeTasks.filter((t) => t.status === 'completed');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Employee Dashboard</h1>
          <p className="text-gray-600">Welcome, {user?.name}!</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-900">{employeeTasks.length}</p>
              </div>
              <Building2 className="w-10 h-10 text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-gray-900">{pendingTasks.length}</p>
              </div>
              <Clock className="w-10 h-10 text-orange-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{completedTasks.length}</p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Completion %</p>
                <p className="text-3xl font-bold text-gray-900">
                  {employeeTasks.length > 0
                    ? Math.round((completedTasks.length / employeeTasks.length) * 100)
                    : 0}
                  %
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-600 opacity-20" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/employee/tasks"
            className="bg-blue-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <Clock className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-bold text-lg">My Tasks</h3>
            <p className="text-sm text-blue-100">{pendingTasks.length} pending tasks</p>
          </Link>

          <Link
            to="/employee/completed-tasks"
            className="bg-green-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <CheckCircle2 className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-bold text-lg">Completed Tasks</h3>
            <p className="text-sm text-green-100">{completedTasks.length} completed</p>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/employee/profile"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
            >
              View Profile
            </Link>
            <Link
              to="/properties"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
            >
              View Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
