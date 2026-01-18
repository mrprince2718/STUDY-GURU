
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { generateNotes } from '../services/geminiService';

const FileTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;

const NotesPage: React.FC = () => {
    const [content, setContent] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!content.trim()) {
            setError('Please paste some content to summarize.');
            return;
        }

        setLoading(true);
        setError(null);
        setNotes('');

        try {
            const result = await generateNotes(content);
            setNotes(result);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            <Card className="flex flex-col">
                <h1 className="text-2xl font-bold text-text-primary">AI Note Maker</h1>
                <p className="text-text-secondary mt-1 mb-4">Paste your text below to generate structured notes.</p>
                <textarea
                    className="flex-grow w-full p-4 bg-gray-800 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Paste your lecture transcript, article, or research paper here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <Button onClick={handleGenerate} disabled={loading} className="mt-4 w-full">
                    {loading ? <Spinner size="sm" /> : <FileTextIcon />}
                    <span className="ml-2">Generate Notes</span>
                </Button>
                {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
            </Card>
            <Card className="flex flex-col">
                <h2 className="text-2xl font-bold text-text-primary mb-4">Generated Notes</h2>
                <div className="flex-grow overflow-y-auto p-4 bg-gray-800 rounded-lg">
                    {loading ? (
                        <div className="flex items-center justify-center h-full">
                            <Spinner />
                        </div>
                    ) : (
                        <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: notes.replace(/\n/g, '<br />') }}></div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default NotesPage;
