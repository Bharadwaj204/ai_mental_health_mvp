import { useState } from 'react';
import Chat from '../components/Chat';
import EmergencyButton from '../components/EmergencyButton';
import { Heart, MessageCircle } from 'lucide-react';

const Home = () => {
  const [userId] = useState('user123'); // Mock user ID

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <Heart className="text-blue-500" size={48} />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Your Mental Health Companion</h1>
        <p className="text-lg text-gray-600 mb-4">
          I'm here to listen and support you. Let's chat about how you're feeling.
        </p>
        <p className="text-sm text-gray-500 bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-400">
          <strong>Disclaimer:</strong> Not a medical service. If in crisis, use emergency resources.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <MessageCircle className="text-green-500 mr-2" size={24} />
            <h2 className="text-xl font-semibold">Chat with AI</h2>
          </div>
          <Chat userId={userId} />
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <EmergencyButton />
        </div>
      </div>
    </div>
  );
};

export default Home;
