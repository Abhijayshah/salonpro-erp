import { useState } from 'react';
import { Search, Plus, Filter, Star, Phone, Mail, Calendar } from 'lucide-react';

const mockCustomers = [
  { id: '1', name: 'Emma Watson', mobile: '+1 234 567 8900', email: 'emma@example.com', tier: 'GOLD', points: 450, lastVisit: '2025-10-15', totalSpent: 1250 },
  { id: '2', name: 'James Smith', mobile: '+1 987 654 3210', email: 'james@example.com', tier: 'REGULAR', points: 50, lastVisit: '2025-11-02', totalSpent: 150 },
  { id: '3', name: 'Sophia Chen', mobile: '+1 456 789 0123', email: 'sophia@example.com', tier: 'PLATINUM', points: 1200, lastVisit: '2025-11-10', totalSpent: 3400 },
];

const CRMPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header & Controls */}
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search customers..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
            <Plus className="w-4 h-4" />
            <span>Add Customer</span>
          </button>
        </div>
      </div>

      {/* Customer Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCustomers.map((customer) => (
          <div key={customer.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-lg">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{customer.name}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    customer.tier === 'PLATINUM' ? 'bg-purple-100 text-purple-700' :
                    customer.tier === 'GOLD' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {customer.tier}
                  </span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-indigo-600">
                <Star className="w-5 h-5" fill={customer.points > 500 ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" /> {customer.mobile}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" /> {customer.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" /> Last Visit: {customer.lastVisit}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Loyalty Points</p>
                <p className="font-bold text-indigo-600 text-lg">{customer.points}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Spent</p>
                <p className="font-bold text-gray-900 text-lg">${customer.totalSpent}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRMPage;
