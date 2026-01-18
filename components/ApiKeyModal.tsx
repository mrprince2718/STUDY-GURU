
import React, { useState, useEffect } from 'react';
import Modal from './ui/Modal';
import Input from './ui/Input';
import Button from './ui/Button';
import { useAuth } from '../hooks/useAuth';

export const ApiKeyModal: React.FC = () => {
  const { apiKey, setApiKey, isApiKeyModalOpen, closeApiKeyModal } = useAuth();
  const [localApiKey, setLocalApiKey] = useState('');

  useEffect(() => {
    if (apiKey) {
      setLocalApiKey(apiKey);
    }
  }, [apiKey]);

  const handleSave = () => {
    setApiKey(localApiKey);
    closeApiKeyModal();
  };

  return (
    <Modal isOpen={isApiKeyModalOpen} onClose={closeApiKeyModal} title="Manage Gemini API Key">
      <div className="space-y-4">
        <p className="text-sm text-text-secondary">
          To use the AI-powered features, you need to provide your own Google Gemini API key. Your key is stored securely in your browser's local storage and is never sent to our servers.
        </p>
        <div>
          <label htmlFor="apiKey" className="block text-sm font-medium text-text-secondary mb-1">
            Your API Key
          </label>
          <Input
            id="apiKey"
            type="password"
            placeholder="Enter your Gemini API Key"
            value={localApiKey}
            onChange={(e) => setLocalApiKey(e.target.value)}
          />
        </div>
        <div className="flex justify-end pt-2">
          <Button onClick={handleSave}>Save Key</Button>
        </div>
      </div>
    </Modal>
  );
};
