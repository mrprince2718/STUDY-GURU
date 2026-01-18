
import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { user } = useAuth();
  
  return (
    <header className="relative z-10 flex items-center justify-between flex-shrink-0 h-16 px-4 bg-surface border-b border-gray-700 sm:px-6 lg:px-8">
      <button
        className="text-gray-400 lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <MenuIcon />
      </button>
      <div className="flex items-center ml-auto">
        <div className="flex items-center ml-6">
          <span className="font-medium text-text-primary">{user?.name}</span>
          <img
            className="w-10 h-10 ml-4 rounded-full"
            src={user?.avatarUrl}
            alt={user?.name}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
