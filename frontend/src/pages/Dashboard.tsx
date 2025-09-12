import { useState, useEffect } from 'react';
import axios from 'axios';
import MoodTracker from '../components/MoodTracker';

interface MoodEntry {
  id: string;
  mood: string;
  date: string;
}

const Dashboard = () => {
  const [moods, setMoods] = useState<MoodEntry[]>([]);

  useEffect(() => {
    // Mock fetch moods
    setMoods([
      { id: '1', mood: 'happy', date: '2023-10-01' },
      { id: '2', mood: 'sad', date: '2023-10-02' },
    ]);
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Mood Dashboard</h1>
      <MoodTracker />
      <h2 className="text-xl mb-2">Mood History</h2>
      <ul>
        {moods.map((mood) => (
          <li key={mood.id} className="mb-2">
            {mood.date}: {mood.mood}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
