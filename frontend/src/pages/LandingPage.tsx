import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Calendar, Users, TrendingUp, ShieldCheck, Check } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
          <Scissors className="w-8 h-8" />
          SalonPro ERP
        </div>
        <div className="space-x-4">
          <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium">Login</Link>
          <Link to="/register" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
            Start Free Trial
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
        >
          Manage Your Salon Like a Pro
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
        >
          The all-in-one POS, CRM, and Scheduling platform built specifically for Salons, Spas, and Beauty Parlours.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-4"
        >
          <Link to="/register" className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-indigo-700 transition shadow-lg">
            Start Free Trial
          </Link>
          <button className="bg-white text-indigo-600 border border-indigo-600 px-8 py-3 rounded-lg text-lg font-bold hover:bg-indigo-50 transition">
            Book Demo
          </button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">Everything you need to scale</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<Calendar className="w-10 h-10 text-indigo-600" />}
              title="Smart Scheduling"
              description="Manage appointments effortlessly with our drag-and-drop calendar and automated reminders."
            />
            <FeatureCard 
              icon={<Users className="w-10 h-10 text-indigo-600" />}
              title="Customer CRM"
              description="Build loyalty with detailed customer profiles, visit history, and personalized marketing."
            />
            <FeatureCard 
              icon={<TrendingUp className="w-10 h-10 text-indigo-600" />}
              title="POS & Billing"
              description="Fast checkout, split payments, inventory tracking, and GST-ready invoicing."
            />
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">Simple, transparent pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard 
              title="Starter"
              price="$29"
              features={['1 Location', 'Up to 3 Staff', 'Basic POS', 'Appointment Scheduling']}
            />
            <PricingCard 
              title="Pro"
              price="$79"
              highlighted={true}
              features={['Up to 3 Locations', 'Unlimited Staff', 'Advanced POS & Inventory', 'CRM & Marketing', 'WhatsApp Integration']}
            />
            <PricingCard 
              title="Enterprise"
              price="Custom"
              features={['Unlimited Locations', 'Custom App', 'Dedicated Account Manager', 'API Access', 'Custom Reporting']}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <span className="text-xl font-bold">SalonPro ERP</span>
          </div>
          <p className="text-gray-400">Enterprise-grade SaaS platform for beauty businesses.</p>
          <p className="text-gray-500 mt-8">© 2026 SalonPro ERP. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const PricingCard = ({ title, price, features, highlighted = false }: { title: string, price: string, features: string[], highlighted?: boolean }) => (
  <div className={`p-8 rounded-xl ${highlighted ? 'bg-indigo-600 text-white shadow-xl scale-105 transform' : 'bg-gray-50 text-gray-900 border border-gray-200'}`}>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <div className="text-4xl font-extrabold mb-6">{price}<span className="text-lg font-normal opacity-80">/mo</span></div>
    <ul className="space-y-4 mb-8">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center gap-3">
          <Check className={`w-5 h-5 ${highlighted ? 'text-indigo-200' : 'text-indigo-600'}`} />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <Link to="/register" className={`block text-center w-full py-3 rounded-lg font-bold transition ${highlighted ? 'bg-white text-indigo-600 hover:bg-gray-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
      Get Started
    </Link>
  </div>
);

export default LandingPage;
