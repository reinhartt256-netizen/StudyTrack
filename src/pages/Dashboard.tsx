import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardDemo from '../components/DashboardDemo';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div id="dashboard-page" className="min-h-screen bg-slate-50">
      <DashboardDemo 
        onBack={() => navigate('/')} 
        institutionEmail={localStorage.getItem('registered_email') || undefined} 
      />
    </div>
  );
}
