import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import API from '../../api/axios';
import { Check, X, Users, Calendar, AlertCircle } from 'lucide-react';

const SuperadminDashboard = () => {
  const [activeTab, setActiveTab] = useState('events'); // 'events' or 'clubs'
  const [pendingEvents, setPendingEvents] = useState([]);
  const [pendingClubs, setPendingClubs] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);
const fetchData = async () => {
  try {
    if (activeTab === 'events') {
      // Use the new specific endpoint
      const { data } = await API.get('/superadmin/pending-events');
      setPendingEvents(data);
    } else {
      const { data } = await API.get('/superadmin/pending');
      setPendingClubs(data);
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }
};

  const handleApproveEvent = async (id) => {
    try {
      await API.put(`/superadmin/approve-event/${id}`);
      alert("Event Approved!");
      fetchData();
    } catch (err) { alert("Approval failed"); }
  };

  const handleVerifyClub = async (id) => {
    try {
      await API.put(`/superadmin/approve/${id}`);
      alert("Club Verified!");
      fetchData();
    } catch (err) { alert("Verification failed"); }
  };

  return (
    <DashboardLayout title="Superadmin Control Panel">
      {/* Tab Switcher */}
      <div className="flex gap-4 mb-8 bg-white p-2 rounded-xl border w-fit">
        <button 
          onClick={() => setActiveTab('events')}
          className={`px-6 py-2 rounded-lg font-medium transition ${activeTab === 'events' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
        >
          Pending Events
        </button>
        <button 
          onClick={() => setActiveTab('clubs')}
          className={`px-6 py-2 rounded-lg font-medium transition ${activeTab === 'clubs' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}
        >
          Verify Clubs
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'events' ? (
          pendingEvents.length === 0 ? <EmptyState msg="No events to approve" /> : (
            pendingEvents.map(event => (
              <ApprovalCard 
                key={event._id} 
                title={event.title} 
                subtitle={`By: ${event.createdBy?.name}`} 
                onApprove={() => handleApproveEvent(event._id)} 
              />
            ))
          )
        ) : (
          pendingClubs.length === 0 ? <EmptyState msg="No clubs to verify" /> : (
            pendingClubs.map(club => (
              <ApprovalCard 
                key={club._id} 
                title={club.name} 
                subtitle={club.email} 
                onApprove={() => handleVerifyClub(club._id)} 
              />
            ))
          )
        )}
      </div>
    </DashboardLayout>
  );
};

const ApprovalCard = ({ title, subtitle, onApprove }) => (
  <div className="bg-white p-6 rounded-2xl border flex justify-between items-center shadow-sm">
    <div>
      <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
      <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
    <button 
      onClick={onApprove}
      className="bg-green-50 text-green-600 p-3 rounded-xl hover:bg-green-100 transition"
    >
      <Check size={24} />
    </button>
  </div>
);

const EmptyState = ({ msg }) => (
  <div className="text-center py-20 bg-white rounded-2xl border border-dashed">
    <AlertCircle className="mx-auto text-gray-300 mb-2" size={48} />
    <p className="text-gray-400">{msg}</p>
  </div>
);

export default SuperadminDashboard;