import React from 'react';
import { Header } from './Header';
import { WelcomeCard } from './WelcomeCard';
import { UserInfoCard } from './UserInfoCard';
import { QuickActionsCard } from './QuickActionsCard';
import { useNavigate } from 'react-router-dom';

export const Dashboard = ({ usuario, onLogout }) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <WelcomeCard usuario={usuario} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <UserInfoCard usuario={usuario} />
          </div>

          <div className="lg:col-span-2">
            <QuickActionsCard usuario={usuario} />
          </div>
        </div>
      </div>

    </div>
  );
};