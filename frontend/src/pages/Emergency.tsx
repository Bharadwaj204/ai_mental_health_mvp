const Emergency = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-red-600">Emergency Resources</h1>
      <p className="mb-4">If you are in crisis, please contact:</p>
      <ul className="list-disc pl-5">
        <li>Emergency: 911 (US)</li>
        <li>National Suicide Prevention Lifeline: 988</li>
        <li>India: 112 or local helpline</li>
      </ul>
      <p className="mt-4 text-sm text-gray-600">
        This app is not a substitute for professional help.
      </p>
    </div>
  );
};

export default Emergency;
