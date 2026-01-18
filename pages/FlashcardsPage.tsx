
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import FlashcardComponent from '../components/Flashcard';
import { generateFlashcards } from '../services/geminiService';
import { Flashcard } from '../types';

const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 9.5 7h0A2.5 2.5 0 0 1 7 4.5v0A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v0A2.5 2.5 0 0 1 14.5 7h0A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 14.5 2z"/><path d="M12 17.5a2.5 2.5 0 0 1-2.5-2.5v-3.5a2.5 2.5 0 0 1 5 0v3.5A2.5 2.5 0 0 1 12 17.5z"/><path d="M20 12c0 4.4-3.6 8-8 8s-8-3.6-8-8c0-2.4 1.1-4.5 2.7-6"/><path d="M4 12c0 4.4 3.6 8 8 8s8-3.6 8-8c0-2.4-1.1-4.5-2.7-6"/></svg>;

const FlashcardsPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setLoading(true);
    setError(null);
    setFlashcards([]);

    try {
      const result = await generateFlashcards(topic);
      setFlashcards(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-bold text-text-primary">AI Flashcard Generator</h1>
        <p className="text-text-secondary mt-1">Enter a topic, and we'll generate flashcards for you to study.</p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Input
            type="text"
            placeholder="e.g., Photosynthesis, The French Revolution"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex-grow"
          />
          <Button onClick={handleGenerate} disabled={loading} className="w-full sm:w-auto">
            {loading ? <Spinner size="sm" /> : <BrainIcon />}
            <span className="ml-2">Generate</span>
          </Button>
        </div>
        {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
      </Card>

      {loading && (
        <div className="flex flex-col items-center justify-center p-8">
            <Spinner size="lg" />
            <p className="mt-4 text-text-secondary">Generating your flashcards... this might take a moment.</p>
        </div>
      )}

      {flashcards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashcards.map((card, index) => (
            <FlashcardComponent key={index} card={card} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FlashcardsPage;
