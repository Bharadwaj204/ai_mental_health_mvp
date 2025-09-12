import { useState } from 'react';
import axios from 'axios';

const MoodTracker = () => {
  const [mood, setMood] = useState('');

  const submitMood = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/analyze`, {
        mood,
        userId: 'user123',
      });
      alert('Mood recorded');
    } catch (error) {
      console.error('Mood submit error:', error);
    }
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl mb-2">Track Your Mood</h2>
      <select value={mood} onChange={(e) => setMood(e.target.value)} className="border p-2 mr-2">
        <option value="">Select mood</option>
        <option value="happy">Happy</option>
        <option value="sad">Sad</option>
        <option value="anxious">Anxious</option>
      </select>
      <button onClick={submitMood} className="bg-green-500 text-white px-4 py-2 rounded">
        Submit
      </button>
    </div>
  );
};

export default MoodTracker;
