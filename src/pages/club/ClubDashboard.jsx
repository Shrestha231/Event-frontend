import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import API from '../../api/axios';
import { Users, Calendar, Clock, CheckCircle } from 'lucide-react';

const ClubDashboard = () => {
  const [stats, setStats] = useState(null);
  const [myEvents, setMyEvents] = useState([]);

  useEffect(() => {
    const fetchClubData = async () => {
      try {
        // Fetch stats from the API we built in the backend
        const statsRes = await API.get('/events/admin/stats');
        setStats(statsRes.data);

        // Fetch only events created by this club
        const eventsRes = await API.get('/events/admin/my-events');
        setMyEvents(eventsRes.data);
      } catch (err) {
        console.error("Error fetching club data");
      }
    };
    fetchClubData();
  }, []);

  return (
    <DashboardLayout title="Club Admin Panel">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard icon={<Calendar className="text-blue-600"/>} label="Total Events" value={stats?.totalEvents || 0} />
        <StatCard icon={<Users className="text-green-600"/>} label="Total Registrations" value={stats?.totalRegistrations || 0} />
        <StatCard icon={<Clock className="text-yellow-600"/>} label="Pending Approval" value={myEvents.filter(e => !e.isApproved).length} />
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">My Managed Events</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
            <tr>
              <th className="p-4">Event Name</th>
              <th className="p-4">Date</th>
              <th className="p-4">Attendees</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {myEvents.map(event => (
              <tr key={event._id} className="hover:bg-gray-50 transition">
                <td className="p-4 font-medium text-gray-900">{event.title}</td>
                <td className="p-4 text-gray-600">{new Date(event.date).toLocaleDateString()}</td>
                <td className="p-4 text-gray-600">{event.attendees?.length || 0}</td>
                <td className="p-4">
                  {event.isApproved ? (
                    <span className="flex items-center text-green-600 text-sm font-medium">
                      <CheckCircle size={14} className="mr-1"/> Live
                    </span>
                  ) : (
                    <span className="flex items-center text-yellow-600 text-sm font-medium">
                      <Clock size={14} className="mr-1"/> Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export default ClubDashboard;