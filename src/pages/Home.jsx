import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Trophy, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <header className="flex-1 bg-white flex items-center">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
            Make Your College <br />
            <span className="text-blue-600">Life Happen.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Discover, register, and organize events across all college clubs in one centralized platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-200">
              Explore Events <ArrowRight size={20}/>
            </Link>
            <Link to="/register" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition">
              Club Registration
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard icon={<Sparkles className="text-yellow-500" />} title="Discover" desc="Find workshops, hackathons, and cultural fests easily." />
          <FeatureCard icon={<Users className="text-blue-500" />} title="Engage" desc="Connect with your peers and join vibrant club communities." />
          <FeatureCard icon={<Trophy className="text-green-500" />} title="Organize" desc="Tools for club admins to track registrations and attendance." />
        </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
    <div className="flex justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default Home;