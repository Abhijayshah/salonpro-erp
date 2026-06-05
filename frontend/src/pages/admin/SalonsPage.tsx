import { useState } from 'react';
import { Search, Filter, MoreVertical } from 'lucide-react';

const SalonsPage = () => {
  // Mock data for phase 2 initial UI
  const [salons] = useState([
    { id: 1, name: 'Luxe Hair Studio', owner: 'Jane Doe', plan: 'Pro', status: 'Active', joined: '2025-10-12' },
    { id: 2, name: 'Urban Grooming', owner: 'John Smith', plan: 'Starter', status: 'Active', joined: '2025-11-05' },
    { id: 3, name: 'Serenity Spa', owner: 'Alice Wong', plan: 'Enterprise', status: 'Suspended', joined: '2025-08-20' },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header & Controls */}
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search salons..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white w-64"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
            + Add Salon
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-4 font-semibold">Salon Name</th>
              <th className="px-6 py-4 font-semibold">Owner</th>
              <th className="px-6 py-4 font-semibold">Plan</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Joined Date</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {salons.map((salon) => (
              <tr key={salon.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{salon.name}</td>
                <td className="px-6 py-4 text-gray-600">{salon.owner}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold">
                    {salon.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    salon.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {salon.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{salon.joined}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalonsPage;
