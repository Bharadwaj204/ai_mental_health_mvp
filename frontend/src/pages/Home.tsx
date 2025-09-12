import { useState } from 'react';
import Chat from '../components/Chat';
import EmergencyButton from '../components/EmergencyButton';

const Home = () => {
  const [userId] = useState('user123'); // Mock user ID

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">AI Mental Health Companion</h1>
      <p className="mb-4 text-sm text-gray-600">
        Not a medical service. If in crisis, use emergency resources.
      </p>
      <EmergencyButton />
      <Chat userId={userId} />
    </div>
  );
};

export default Home;
