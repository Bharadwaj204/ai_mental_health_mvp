import { useState, useEffect } from 'react';
import MoodTracker from '../components/MoodTracker';
import { BarChart3, Calendar, TrendingUp } from 'lucide-react';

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
      { id: '3', mood: 'anxious', date: '2023-10-03' },
    ]);
  }, []);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
          <BarChart3 className="mr-3 text-blue-500" size={32} />
          Your Mood Dashboard
        </h1>
        <p className="text-gray-600">Track your emotional well-being over time</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <TrendingUp className="text-green-500 mr-2" size={24} />
            <h2 className="text-xl font-semibold">Track Your Mood</h2>
          </div>
          <MoodTracker />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Calendar className="text-purple-500 mr-2" size={24} />
            <h2 className="text-xl font-semibold">Recent Entries</h2>
          </div>
          <div className="space-y-3">
            {moods.slice(-5).map((mood) => (
              <div key={mood.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <span className="text-sm text-gray-600">{mood.date}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  mood.mood === 'happy' ? 'bg-green-100 text-green-800' :
                  mood.mood === 'sad' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {mood.mood}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Mood History</h2>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Date</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Mood</th>
              </tr>
            </thead>
            <tbody>
              {moods.map((mood) => (
                <tr key={mood.id} className="border-t">
                  <td className="px-4 py-2 text-sm text-gray-600">{mood.date}</td>
                  <td className="px-4 py-2 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      mood.mood === 'happy' ? 'bg-green-100 text-green-800' :
                      mood.mood === 'sad' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {mood.mood}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
