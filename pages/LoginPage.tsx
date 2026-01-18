
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const GoogleIcon = () => (
    <svg className="w-5 h-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.4 64.5C308.6 106.5 280.2 96 248 96c-88.8 0-160.1 71.1-160.1 160.1s71.3 160.1 160.1 160.1c98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
    </svg>
);
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>;


const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    // This is a mock login
    const mockUser = {
      name: 'Alex Doe',
      email: 'alex.doe@example.com',
      avatarUrl: 'https://picsum.photos/seed/alexdoe/100/100',
    };
    login(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm text-center">
        <div className="flex justify-center mb-6">
            <BookOpenIcon />
        </div>
        <h1 className="text-3xl font-bold text-text-primary">Welcome to Study Coach</h1>
        <p className="text-text-secondary mt-2 mb-8">Your personal AI-powered study partner.</p>
        
        <Button onClick={handleLogin} className="w-full">
            <GoogleIcon />
            <span className="ml-3">Sign in with Google</span>
        </Button>
        <p className="text-xs text-gray-500 mt-6">
            This is a simulated sign-in. No real authentication is performed.
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
