import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserProfile, Role, Category } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (alias: string, role: Role) => Promise<void>;
  register: (data: Partial<UserProfile>) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock Login
  const login = async (alias: string, role: Role) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: UserProfile = {
      id: 'user-' + Date.now(),
      alias: alias || 'Anonymous Soul',
      role: role,
      theme: 'light',
      interests: [],
      isAnonymous: role === 'guest',
      moodHistory: [],
      journalEntries: [],
      savedArticles: [],
      ...(role === 'expert' ? {
        expertInfo: {
          title: 'Clinical Psychologist',
          licenseNumber: 'PSY-12345',
          specialties: [Category.ANXIETY, Category.TRAUMA],
          isVerified: true
        }
      } : {})
    };
    
    setUser(mockUser);
    setIsLoading(false);
  };

  // Mock Register
  const register = async (data: Partial<UserProfile>) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Longer delay for "onboarding" feel
    
    const newUser: UserProfile = {
      id: 'user-' + Date.now(),
      alias: data.alias || 'Mindful Traveler',
      email: data.email,
      role: data.role || 'user',
      theme: data.theme || 'light',
      interests: data.interests || [],
      isAnonymous: false,
      moodHistory: [],
      journalEntries: [],
      savedArticles: [],
      expertInfo: data.expertInfo,
    };

    setUser(newUser);
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (data: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
