import React, { useState } from 'react';
import { Flashcard as FlashcardType } from '../types';

interface FlashcardProps {
  card: FlashcardType;
}

const Flashcard: React.FC<FlashcardProps> = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="w-full h-64 perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of card */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-surface rounded-xl shadow-lg border border-gray-700 cursor-pointer">
          <p className="text-xl text-center text-text-primary">{card.question}</p>
        </div>
        
        {/* Back of card */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-accent rounded-xl shadow-lg border border-blue-400 cursor-pointer transform rotate-y-180">
          <p className="text-lg text-center text-white">{card.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;