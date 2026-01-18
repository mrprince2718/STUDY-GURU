
import React, { createContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AppContextType {
  user: User | null;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Hardcoded default user since login is removed
  const [user] = useState<User>({
    name: 'Student User',
    email: 'student@example.com',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  });

  return (
    <AppContext.Provider
      value={{
        user,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
