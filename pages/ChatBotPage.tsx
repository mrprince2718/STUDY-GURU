
import React, { useState, useRef, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Spinner from '../components/ui/Spinner';

// Logic constants from the user's provided code
const LLM_API_URL = "https://backend.buildpicoapps.com/aero/run/llm-api?pk=v1-Z0FBQUFBQnBYNnRiSENveE01LXZyUW9YV0pLWmtHVnF2Q1lKSm9xWGVrNDg1dVVuck8xWDkyaGJQVUFuWE5TWFBSZmk4TWFZSlNRTkd5TnhFRUhwZEd3UEhPT1VrS05WV0E9PQ==";
const IMAGE_API_URL = "https://backend.buildpicoapps.com/aero/run/image-generation-api?pk=v1-Z0FBQUFBQnBYNnRiSENveE01LXZyUW9YV0pLWmtHVnF2Q1lKSm9xWGVrNDg1dVVuck8xWDkyaGJQVUFuWE5TWFBSZmk4TWFZSlNRTkd5TnhFRUhwZEd3UEhPT1VrS05WV0E9PQ==";

interface ChatMessage {
    id: string;
    text?: string;
    imageUrl?: string;
    isUser: boolean;
    type: 'text' | 'image';
}

const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const InfoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;

const ChatBotPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    // Parse bold text like **text**
    const parseBold = (text: string) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    // Render text with basic Markdown formatting (Headings, Lists, Bold)
    const renderMessageContent = (text: string) => {
        const lines = text.split('\n');
        return lines.map((line, index) => {
            // Main Title (#)
            if (line.trim().startsWith('# ')) {
                return <h3 key={index} className="text-xl font-bold text-accent mt-4 mb-2 pb-1 border-b border-gray-600">{line.substring(2)}</h3>;
            }
            // Subtitle (##)
            if (line.trim().startsWith('## ')) {
                return <h4 key={index} className="text-lg font-bold text-secondary mt-3 mb-1">{line.substring(3)}</h4>;
            }
            // Section (###)
            if (line.trim().startsWith('### ')) {
                return <h5 key={index} className="text-md font-bold text-text-primary mt-2 mb-1">{line.substring(4)}</h5>;
            }
            // Unordered List items (- or *)
            if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                const content = line.trim().substring(2);
                return (
                    <div key={index} className="flex ml-2 mb-1">
                        <span className="text-accent mr-2">•</span>
                        <span className="text-text-secondary">{parseBold(content)}</span>
                    </div>
                );
            }
             // Ordered List items (1. )
             if (/^\d+\.\s/.test(line.trim())) {
                 const dotIndex = line.indexOf('.');
                 const number = line.substring(0, dotIndex + 1);
                 const content = line.substring(dotIndex + 1).trim();
                 return (
                     <div key={index} className="flex ml-2 mb-1">
                         <span className="text-accent mr-2 font-mono">{number}</span>
                         <span className="text-text-secondary">{parseBold(content)}</span>
                     </div>
                 );
             }

            // Empty lines
            if (line.trim() === '') {
                return <div key={index} className="h-2"></div>;
            }
            
            // Standard paragraph
            return <p key={index} className="mb-1 text-text-primary leading-relaxed">{parseBold(line)}</p>;
        });
    };

    const callApi = async (apiUrl: string, prompt: string, prependPersona: boolean = false) => {
        let finalPrompt = prompt;
        if (prependPersona) {
            // Updated persona prompt for better formatting
            finalPrompt = "Follow instructions precisely! If the user asks to generate, create or make an image, photo, or picture by describing it, You will reply with '/image' + description. Otherwise, you must explain the topic in detail. Use a readable response format with a Main Title (#), Headings (##), Subheadings (###), Paragraphs, and Emojis to make it engaging. Use bullet points for lists. Avoid additional explanations about the format." + prompt;
        }

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({prompt: finalPrompt})
        });

        return response.json();
    };

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userText = input.trim();
        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            text: userText,
            isUser: true,
            type: 'text'
        };

        setMessages(prev => [...prev, newMessage]);
        setInput('');
        setLoading(true);

        // Determine API URL based on input
        const isDirectImageRequest = userText.startsWith('/image');
        const apiUrl = isDirectImageRequest ? IMAGE_API_URL : LLM_API_URL;
        
        try {
            const prompt = isDirectImageRequest ? userText.substring(6).trim() : userText;
            const prependPersona = !isDirectImageRequest;

            const data = await callApi(apiUrl, prompt, prependPersona);

            if (data.status === 'success') {
                if (isDirectImageRequest) {
                     addBotImage(data.imageUrl);
                } else {
                    // Logic to check if LLM wants to generate an image
                    if (data.text.trim().toLowerCase().startsWith('/image')) {
                        const imageDescription = data.text.substring(data.text.toLowerCase().indexOf('/image') + 6).trim();
                        // Recursive call for image
                        const imageData = await callApi(IMAGE_API_URL, imageDescription, false);
                        if (imageData.status === 'success') {
                            addBotImage(imageData.imageUrl);
                        } else {
                            addBotMessage("Error generating image.");
                        }
                    } else {
                        addBotMessage(data.text);
                    }
                }
            } else {
                addBotMessage("An error occurred. Please try again.");
            }

        } catch (error) {
            console.error(error);
            addBotMessage("Connection error.");
        } finally {
            setLoading(false);
        }
    };

    const addBotMessage = (text: string) => {
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            text,
            isUser: false,
            type: 'text'
        }]);
    };

    const addBotImage = (url: string) => {
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            imageUrl: url,
            isUser: false,
            type: 'image'
        }]);
    };

    return (
        <Card className="flex flex-col h-[calc(100vh-120px)] relative">
            <div className="flex justify-between items-center border-b border-gray-700 pb-4 mb-4">
                <h1 className="text-2xl font-bold text-text-primary">AI Chat Assistant</h1>
                 <div className="relative">
                    <button 
                        onClick={() => setShowInfo(!showInfo)}
                        className="text-text-secondary hover:text-white transition-colors"
                    >
                        <InfoIcon />
                    </button>
                    {showInfo && (
                        <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-10 text-sm text-text-secondary">
                            Simply ask for an image by describing it or type <strong>/image</strong> followed by the description to generate an image.
                        </div>
                    )}
                </div>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4 pr-2">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                        {msg.type === 'text' ? (
                             <div className={`max-w-[85%] px-4 py-3 rounded-lg ${msg.isUser ? 'bg-primary text-white rounded-br-sm' : 'bg-gray-700 text-text-primary rounded-bl-sm'} shadow-sm`}>
                                {msg.isUser ? (
                                    <p className="whitespace-pre-wrap">{msg.text}</p>
                                ) : (
                                    <div className="text-sm">
                                        {renderMessageContent(msg.text || "")}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div 
                                className="relative cursor-pointer group"
                                onClick={() => setFullScreenImage(msg.imageUrl || null)}
                            >
                                <img 
                                    src={msg.imageUrl} 
                                    alt="Generated" 
                                    className="max-w-xs rounded-lg border-2 border-gray-700 hover:border-accent transition-colors"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 text-white font-bold bg-black bg-opacity-50 px-2 py-1 rounded">View</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-700 text-text-primary px-4 py-2 rounded-lg flex items-center">
                            <Spinner size="sm" className="mr-2" />
                            <span>Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700 flex gap-2">
                <div className="flex-grow relative">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type your message..."
                        disabled={loading}
                    />
                </div>
                <Button onClick={handleSend} disabled={loading || !input.trim()}>
                    <SendIcon />
                </Button>
            </div>

            {/* Full Screen Image Modal */}
            {fullScreenImage && (
                <div 
                    className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
                    onClick={() => setFullScreenImage(null)}
                >
                    <div className="relative max-w-4xl max-h-full">
                         <img 
                            src={fullScreenImage} 
                            alt="Full screen" 
                            className="max-h-[90vh] max-w-full rounded-lg" 
                        />
                         <button 
                            className="absolute bottom-[-50px] left-1/2 transform -translate-x-1/2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                            onClick={(e) => {
                                e.stopPropagation();
                                const a = document.createElement('a');
                                a.href = fullScreenImage;
                                a.download = 'generated-image.png';
                                document.body.appendChild(a);
                                a.click();
                                document.body.removeChild(a);
                            }}
                        >
                            Download
                        </button>
                    </div>
                </div>
            )}
        </Card>
    );
};

export default ChatBotPage;
