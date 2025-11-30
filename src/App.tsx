import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { PropertyProvider } from './contexts/PropertyContext';
import { TaskProvider } from './contexts/TaskContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useDemoData } from './hooks/useDemoData';

import { Home } from './pages/public/Home';
import { Properties } from './pages/public/Properties';
import { PropertyDetails } from './pages/public/PropertyDetails';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';

import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';

import { ManagerDashboard } from './pages/manager/Dashboard';
import { AddProperty } from './pages/manager/AddProperty';
import { EditProperty } from './pages/manager/EditProperty';
import { ManageAds } from './pages/manager/ManageAds';
import { Employees } from './pages/manager/Employees';
import { AssignTasks } from './pages/manager/AssignTasks';
import { ManagerProfile } from './pages/manager/Profile';

import { EmployeeDashboard } from './pages/employee/Dashboard';
import { EmployeeTasks } from './pages/employee/Tasks';
import { CompletedTasks } from './pages/employee/CompletedTasks';
import { EmployeeProfile } from './pages/employee/Profile';

function AppContent() {
  useDemoData();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/properties" element={<Properties />} />
                  <Route path="/property/:id" element={<PropertyDetails />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />

                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  <Route
                    path="/manager/dashboard"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <ManagerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/add-property"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <AddProperty />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/edit-property/:id"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <EditProperty />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/ads"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <ManageAds />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/employees"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <Employees />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/assign-tasks"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <AssignTasks />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manager/profile"
                    element={
                      <ProtectedRoute requiredRole="manager">
                        <ManagerProfile />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/employee/dashboard"
                    element={
                      <ProtectedRoute requiredRole="employee">
                        <EmployeeDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/employee/tasks"
                    element={
                      <ProtectedRoute requiredRole="employee">
                        <EmployeeTasks />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/employee/completed-tasks"
                    element={
                      <ProtectedRoute requiredRole="employee">
                        <CompletedTasks />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/employee/profile"
                    element={
                      <ProtectedRoute requiredRole="employee">
                        <EmployeeProfile />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <PropertyProvider>
          <TaskProvider>
            <AppContent />
          </TaskProvider>
        </PropertyProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
