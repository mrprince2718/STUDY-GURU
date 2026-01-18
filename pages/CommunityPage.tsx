
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import { CommunityPost } from '../types';

const mockPosts: CommunityPost[] = [
  {
    id: 1,
    author: 'Alice Johnson',
    avatarUrl: 'https://picsum.photos/seed/alice/40/40',
    title: 'Struggling with Quantum Mechanics',
    content: 'Can anyone explain the Heisenberg Uncertainty Principle in simple terms? I\'m having a hard time grasping the concept for my upcoming exam.',
    timestamp: '2 hours ago',
    comments: [
      { author: 'Bob Smith', avatarUrl: 'https://picsum.photos/seed/bob/40/40', content: 'Think of it like trying to measure a moving car\'s exact position and speed at the same time. The more precisely you measure one, the less precise the other becomes!', timestamp: '1 hour ago' },
      { author: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/charlie/40/40', content: 'Khan Academy has a great video on this. I highly recommend it.', timestamp: '30 mins ago' },
    ]
  },
  {
    id: 2,
    author: 'David Williams',
    avatarUrl: 'https://picsum.photos/seed/david/40/40',
    title: 'Best resources for learning Organic Chemistry reactions?',
    content: 'I need to memorize a lot of reactions for my O-Chem final. Does anyone have recommendations for good websites, apps, or mnemonic devices?',
    timestamp: '5 hours ago',
    comments: []
  },
];

const CommunityPage: React.FC = () => {
  const [posts, setPosts] = useState<CommunityPost[]>(mockPosts);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(posts[0]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
      <Card className="col-span-1 md:col-span-1 lg:col-span-1 flex flex-col">
        <h1 className="text-2xl font-bold text-text-primary border-b border-gray-700 pb-4 mb-4">Discussions</h1>
        <div className="flex-grow overflow-y-auto space-y-4 -mr-2 pr-2">
          {posts.map(post => (
            <div key={post.id} onClick={() => setSelectedPost(post)} className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedPost?.id === post.id ? 'bg-primary' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <h3 className={`font-bold ${selectedPost?.id === post.id ? 'text-white' : 'text-text-primary'}`}>{post.title}</h3>
              <p className="text-xs text-gray-400 mt-1">by {post.author} - {post.timestamp}</p>
            </div>
          ))}
        </div>
      </Card>
      
      <Card className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col">
        {selectedPost ? (
          <>
            <div className="border-b border-gray-700 pb-4 mb-4">
              <h2 className="text-2xl font-bold text-text-primary">{selectedPost.title}</h2>
              <div className="flex items-center mt-2 text-sm text-text-secondary">
                <img src={selectedPost.avatarUrl} alt={selectedPost.author} className="w-8 h-8 rounded-full mr-2" />
                <span>{selectedPost.author}</span>
                <span className="mx-2">•</span>
                <span>{selectedPost.timestamp}</span>
              </div>
            </div>
            <div className="flex-grow overflow-y-auto space-y-4">
              <p className="text-text-primary whitespace-pre-wrap">{selectedPost.content}</p>
              
              <h4 className="text-lg font-bold text-text-primary pt-4 border-t border-gray-700">Comments ({selectedPost.comments.length})</h4>
              <div className="space-y-4">
                {selectedPost.comments.map((comment, index) => (
                  <div key={index} className="flex items-start">
                    <img src={comment.avatarUrl} alt={comment.author} className="w-8 h-8 rounded-full mr-3 mt-1" />
                    <div className="bg-gray-800 p-3 rounded-lg flex-1">
                      <div className="flex items-center text-sm">
                        <span className="font-bold text-text-primary">{comment.author}</span>
                        <span className="text-gray-400 ml-2">{comment.timestamp}</span>
                      </div>
                      <p className="text-text-secondary mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
             <div className="mt-4 pt-4 border-t border-gray-700 flex items-center gap-3">
                <input type="text" placeholder="Add a comment..." className="w-full flex-grow bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm" />
                <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm">Post</button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-text-secondary">
            <p>Select a discussion to view</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default CommunityPage;
