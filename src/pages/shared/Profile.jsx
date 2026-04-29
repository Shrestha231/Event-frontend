import React from 'react';
import { useSelector } from 'react-redux';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { User, Mail, Shield } from 'lucide-react';

const Profile = () => {
  const { role } = useSelector((state) => state.auth);
  // In a real app, you'd fetch full user data here using useEffect

  return (
    <DashboardLayout title="My Profile">
      <div className="max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <User size={48} className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">User Name</h2>
          <p className="text-gray-500 mb-6 font-medium uppercase tracking-wider text-sm">{role}</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center p-3 bg-gray-50 rounded-xl">
            <Mail className="text-gray-400 mr-3" size={20} />
            <span className="text-gray-700">user@college.edu</span>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded-xl">
            <Shield className="text-gray-400 mr-3" size={20} />
            <span className="text-gray-700">Verified Account</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;