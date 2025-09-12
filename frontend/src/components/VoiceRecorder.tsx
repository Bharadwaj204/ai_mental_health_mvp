import { useState } from 'react';
import axios from 'axios';

const VoiceRecorder = () => {
  const [recording, setRecording] = useState(false);

  const startRecording = () => {
    setRecording(true);
    // Mock recording
  };

  const stopRecording = async () => {
    setRecording(false);
    // Mock send audio
    try {
      const formData = new FormData();
      // formData.append('audio', audioBlob);
      // await axios.post(`${import.meta.env.VITE_API_URL}/voice`, formData);
      alert('Voice sent (mock)');
    } catch (error) {
      console.error('Voice error:', error);
    }
  };

  return (
    <div className="mb-4">
      <button
        onClick={recording ? stopRecording : startRecording}
        className="bg-purple-500 text-white px-4 py-2 rounded"
      >
        {recording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default VoiceRecorder;
