import React from 'react';

interface WelcomePageProps {
  name: string;
  phoneNumber: string;
  onLogout: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ name, phoneNumber, onLogout }) => {
  return (
    <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-lg text-center">
      <h1 className="text-3xl font-bold text-slate-800">Welcome!</h1>
      <div className="space-y-2">
        {name && <p className="text-xl text-slate-600">{name}</p>}
        <p className="text-lg text-slate-500">{phoneNumber}</p>
      </div>
      <button
        onClick={onLogout}
        className="w-full py-3 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
      >
        Logout
      </button>
    </div>
  );
};

export default WelcomePage;
