
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
import { PerformanceData } from '../types';

const mockPerformanceData: PerformanceData[] = [
  { subject: 'Physics', score: 85, fullMark: 100 },
  { subject: 'Chemistry', score: 92, fullMark: 100 },
  { subject: 'Maths', score: 78, fullMark: 100 },
  { subject: 'Biology', score: 88, fullMark: 100 },
  { subject: 'English', score: 95, fullMark: 100 },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Welcome back, {user?.name.split(' ')[0]}!</h1>
        <p className="text-text-secondary mt-1">Here's a summary of your academic progress.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
            <h3 className="text-lg font-semibold text-text-secondary">Overall Score</h3>
            <p className="text-4xl font-bold text-secondary mt-2">88%</p>
        </Card>
        <Card>
            <h3 className="text-lg font-semibold text-text-secondary">Flashcards Created</h3>
            <p className="text-4xl font-bold text-accent mt-2">124</p>
        </Card>
        <Card>
            <h3 className="text-lg font-semibold text-text-secondary">Notes Generated</h3>
            <p className="text-4xl font-bold text-yellow-500 mt-2">32</p>
        </Card>
        <Card>
            <h3 className="text-lg font-semibold text-text-secondary">Doubts Solved</h3>
            <p className="text-4xl font-bold text-red-500 mt-2">57</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-2xl font-bold mb-6 text-text-primary">Subject Performance</h2>
        <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
                <BarChart data={mockPerformanceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                    <XAxis dataKey="subject" tick={{ fill: '#d1d5db' }} />
                    <YAxis tick={{ fill: '#d1d5db' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4a5568' }} />
                    <Legend wrapperStyle={{ color: '#d1d5db' }}/>
                    <Bar dataKey="score" fill="#4f46e5" name="Your Score" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
