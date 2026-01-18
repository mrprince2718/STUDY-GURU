import React, { createContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AppContextType {
  user: User | null;
  login: (user: User) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    name: 'Student User',
    email: 'student@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  });

  const login = (newUser: User) => {
    setUser(newUser);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};