import { useState } from 'react';
import axios from 'axios';

const MoodTracker = () => {
  const [mood, setMood] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userId] = useState('user123'); // Mock user ID

  const submitMood = async () => {
    if (!mood.trim()) {
      setError('Please enter your mood.');
      return;
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/analyze`, { 
        text: mood, 
        userId 
      });
      setError('');
      setSuccess(`Mood recorded: ${response.data.mood}`);
      setMood(''); // Clear the input
    } catch (err) {
      console.error('Mood submit error: ', err);
      setError('Failed to submit mood. Please try again.');
      setSuccess('');
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <textarea
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="How are you feeling today? Describe your mood..."
          className="w-full p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
        />
      </div>
      <button 
        onClick={submitMood}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
        disabled={!mood.trim()}
      >
        Track My Mood
      </button>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      {success && <p className="text-green-500 text-sm mt-2">{success}</p>}
    </div>
  );
};

export default MoodTracker;
