import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, AuthContextType } from '../types';
import { localStorage } from '../utils/localStorage';
import { hashPassword, verifyPassword, generateId } from '../utils/crypto';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = localStorage.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      const users = localStorage.getUsers();
      const foundUser = users.find((u: User) => u.email === email);

      if (!foundUser) {
        throw new Error('User not found');
      }

      if (!verifyPassword(password, foundUser.passwordHash)) {
        throw new Error('Invalid password');
      }

      localStorage.setCurrentUser(foundUser);
      setUser(foundUser);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: UserRole): Promise<void> => {
    setIsLoading(true);
    try {
      const users = localStorage.getUsers();
      const emailExists = users.some((u: User) => u.email === email);

      if (emailExists) {
        throw new Error('Email already registered');
      }

      const newUser: User = {
        id: generateId(),
        name,
        email,
        passwordHash: hashPassword(password),
        role,
        createdAt: Date.now(),
      };

      users.push(newUser);
      localStorage.setUsers(users);
      localStorage.setCurrentUser(newUser);
      setUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
