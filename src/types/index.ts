export type UserRole = 'manager' | 'employee' | 'public';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  createdAt: number;
}

export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  area: number;
  floor?: number;
  furnishing?: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  propertyType: string;
  dealerName: string;
  dealerPhone?: string;
  dealerEmail?: string;
  commission: number;
  description: string;
  specs: PropertySpecs;
  images: string[];
  managerId: string;
  createdAt: number;
  updatedAt: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  propertyId?: string;
  employeeId: string;
  managerId: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: number;
  createdAt: number;
  completedAt?: number;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

export interface PropertyContextType {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  getPropertyById: (id: string) => Property | undefined;
  getPropertiesByManager: (managerId: string) => Property[];
  searchProperties: (query: string, filters?: PropertyFilters) => Property[];
}

export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  propertyType?: string;
}

export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTasksByEmployee: (employeeId: string) => Task[];
  getTasksByManager: (managerId: string) => Task[];
  completeTask: (id: string) => void;
}
