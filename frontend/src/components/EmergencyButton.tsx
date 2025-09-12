import { useNavigate } from 'react-router-dom';

const EmergencyButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/emergency')}
      className="bg-red-500 text-white px-4 py-2 rounded mb-4"
    >
      Emergency Help
    </button>
  );
};

export default EmergencyButton;
